const { json, options, reasons, unique } = require('./lib/no-service');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return options();
  }

  return json({
    tones: unique(reasons.map((reason) => reason.tone)),
    tags: unique(reasons.flatMap((reason) => reason.tags))
  });
};
