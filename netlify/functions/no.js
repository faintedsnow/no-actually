const { json, options, pickReason, profile, text } = require('./lib/no-service');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return options();
  }

  const params = event.queryStringParameters || {};
  const reason = pickReason({
    tone: params.tone || params.mood,
    tag: params.tag
  });

  if (params.format === 'text') {
    const signature = profile.signature ? `\n${profile.signature}` : '';
    return text(`${reason.text}${signature}`);
  }

  return json({
    reason: reason.text,
    tone: reason.tone,
    tags: reason.tags,
    from: profile.serviceName || 'Personal No-as-a-Service',
    signature: profile.signature || undefined
  });
};
