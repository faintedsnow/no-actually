const express = require('express');
const cors = require("cors");
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.set('trust proxy', true);
const PORT = process.env.PORT || 3000;

function readJson(fileName, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, fileName), 'utf-8'));
  } catch (error) {
    console.warn(`Could not load ${fileName}: ${error.message}`);
    return fallback;
  }
}

function normalizeReasons(items, fallbackTone = 'classic') {
  return items
    .map((item) => {
      if (typeof item === 'string') {
        return {
          text: item,
          tone: fallbackTone,
          tags: []
        };
      }

      return {
        text: item.text || item.reason,
        tone: item.tone || fallbackTone,
        tags: Array.isArray(item.tags) ? item.tags : []
      };
    })
    .filter((item) => item.text);
}

const profile = readJson('profile.json', {});
const classicReasons = normalizeReasons(readJson('reasons.json', []));
const personalReasons = normalizeReasons(profile.reasons || [], profile.defaultTone || 'personal');
const reasons = [...personalReasons, ...classicReasons];

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort();
}

function pickReason({ tone, tag } = {}) {
  let matches = reasons;

  if (tone) {
    matches = matches.filter((reason) => reason.tone.toLowerCase() === tone.toLowerCase());
  }

  if (tag) {
    matches = matches.filter((reason) =>
      reason.tags.some((reasonTag) => reasonTag.toLowerCase() === tag.toLowerCase())
    );
  }

  const pool = matches.length ? matches : reasons;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Rate limiter: 120 requests per minute per IP
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120,
  keyGenerator: (req, res) => {
    return req.headers['cf-connecting-ip'] || req.ip; // Fallback if header missing (or for non-CF)
  },
  message: { error: "Too many requests, please try again later. (120 reqs/min/IP)" }
});

app.use(limiter);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  const response = {
    service: profile.serviceName || 'Personal No-as-a-Service',
    vibe: profile.vibe || 'warm, direct, and lightly funny',
    endpoints: {
      randomNo: '/no',
      byTone: '/no?tone=warm',
      byTag: '/no?tag=work',
      plainText: '/no?format=text',
      tones: '/tones'
    }
  };

  if (profile.ownerName) {
    response.owner = profile.ownerName;
  }

  res.json({
    ...response
  });
});

app.get('/tones', (req, res) => {
  res.json({
    tones: unique(reasons.map((reason) => reason.tone)),
    tags: unique(reasons.flatMap((reason) => reason.tags))
  });
});

// Random rejection reason endpoint
app.get('/no', (req, res) => {
  const reason = pickReason({
    tone: req.query.tone || req.query.mood,
    tag: req.query.tag
  });

  if (req.query.format === 'text') {
    const signature = profile.signature ? `\n${profile.signature}` : '';
    res.type('text/plain').send(`${reason.text}${signature}`);
    return;
  }

  res.json({
    reason: reason.text,
    tone: reason.tone,
    tags: reason.tags,
    from: profile.serviceName || 'Personal No-as-a-Service',
    signature: profile.signature || undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`No-as-a-Service is running on port ${PORT}`);
});
