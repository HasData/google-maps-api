const { GOOGLE_MAPS_SEARCH_API } = require('./consts');
const { buildQuery, doRequest } = require('./utils/http');

// Old parameter names (keyword, country, domain: 'com') still work
const toApiParams = ({ keyword, country, ...params }) => {
  const result = { ...params };

  if (keyword !== undefined && result.q === undefined) {
    result.q = keyword;
  }

  if (country !== undefined && result.gl === undefined) {
    result.gl = String(country).toLowerCase();
  }

  if (result.domain && !String(result.domain).startsWith('google.')) {
    result.domain = `google.${result.domain}`;
  }

  return result;
};

class GoogleMapsAPI {
  /**
   * @param {string} apiKey - HasData API key
   */
  constructor(apiKey = null) {
    if (!apiKey) {
      throw new Error('API Key is not provided');
    }

    this.apiKey = apiKey;
  }

  async scrape(params) {
    const query = buildQuery({ ...toApiParams(params), source: 'nodejs_sdk' });

    const result = await doRequest(`${GOOGLE_MAPS_SEARCH_API}?${query}`, { apiKey: this.apiKey });

    if (result.error) {
      throw new Error(result.error);
    }

    return result;
  }
}

module.exports = GoogleMapsAPI;
