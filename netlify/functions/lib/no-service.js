const fs = require('fs');
const path = require('path');

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS'
};

function readJson(fileName, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), fileName), 'utf-8'));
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

function json(body, statusCode = 200) {
  return {
    statusCode,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  };
}

function text(body, statusCode = 200) {
  return {
    statusCode,
    headers: {
      ...headers,
      'Content-Type': 'text/plain; charset=utf-8'
    },
    body
  };
}

function options() {
  return {
    statusCode: 204,
    headers,
    body: ''
  };
}

module.exports = {
  json,
  options,
  pickReason,
  profile,
  reasons,
  text,
  unique
};
