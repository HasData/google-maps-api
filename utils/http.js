const https = require('https');
const { version } = require('../package.json');

const TIMEOUT_MS = 300000;

const buildQuery = (params) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      // Without [] the API rejects a list that has one item
      const name = key.endsWith('[]') ? key : `${key}[]`;
      value.forEach((item) => query.append(name, item));
    } else if (typeof value === 'object') {
      Object.entries(value).forEach(([name, item]) => {
        if (item !== undefined && item !== null) {
          query.append(`${key}[${name}]`, item);
        }
      });
    } else {
      query.append(key, value);
    }
  });

  return query.toString();
};

const parseResponse = (body, statusCode) => {
  let result;

  try {
    result = JSON.parse(body);
  } catch (e) {
    result = {};
  }

  if (statusCode < 400 && result.requestMetadata && result.requestMetadata.status !== 'error') {
    return result;
  }

  const details = (result.errors || []).map((e) => `${e.field}: ${e.message}`).join('; ');
  const message = details ? `Validation error: ${details}` : result.message || result.errorMessage || result.error;

  const error = new Error(message || `Invalid response (HTTP ${statusCode})`);
  error.statusCode = statusCode;

  if (details) {
    error.validationErrors = result.errors;
  }

  throw error;
};

const doRequest = (url, { apiKey, method = 'GET', body }) => new Promise((resolve, reject) => {
  const headers = {
    'x-api-key': apiKey,
    'User-Agent': `HasData-google-maps-node/${version}`,
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
    headers['Content-Length'] = Buffer.byteLength(body);
  }

  const req = https.request(url, { method, headers }, (res) => {
    let data = '';

    res.setEncoding('utf8');
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      try {
        resolve(parseResponse(data, res.statusCode));
      } catch (error) {
        reject(error);
      }
    });
    res.on('error', reject);
  });

  req.setTimeout(TIMEOUT_MS, () => req.destroy(new Error('Request timed out')));
  req.on('error', reject);
  req.end(body);
});

module.exports = { buildQuery, doRequest, parseResponse };
