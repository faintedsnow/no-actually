const { json, options, profile } = require('./lib/no-service');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return options();
  }

  return json({
    service: profile.serviceName || 'Personal No-as-a-Service',
    vibe: profile.vibe || 'warm, direct, and lightly funny',
    owner: profile.ownerName || undefined,
    endpoints: {
      randomNo: '/no',
      byTone: '/no?tone=warm',
      byTag: '/no?tag=work',
      plainText: '/no?format=text',
      tones: '/tones'
    }
  });
};
