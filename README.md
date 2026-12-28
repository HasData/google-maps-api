# Google Maps API for Node.js

Search Google Maps places and get their address, phone, website, rating and coordinates as JSON with the [Google Maps Search API](https://hasdata.com/apis/google-maps-search-api?utm_source=github&utm_medium=syndication&utm_campaign=google-maps-api) from HasData.

[Get an API key](https://app.hasdata.com/sign-up?utm_source=github&utm_medium=syndication&utm_campaign=google-maps-api) | [API documentation](https://docs.hasdata.com/apis/google-maps/search?utm_source=github&utm_medium=syndication&utm_campaign=google-maps-api)

## Install

```bash
npm install google-maps-scraper-api
```

## Quick start

```js
const GoogleMapsAPI = require('google-maps-scraper-api');

const client = new GoogleMapsAPI('YOUR_API_KEY');

const main = async () => {
  const result = await client.scrape({ q: 'plumber in new york' });

  result.localResults.forEach((place) => {
    console.log(place.title, place.phone, place.rating);
  });
};

main().catch((error) => console.log(error.message));
```

## Methods and parameters

| Method | What it does |
| --- | --- |
| `scrape(params)` | Searches Google Maps and returns a page of places |

Parameters:

| Parameter | What it does |
| --- | --- |
| `q` | Required. What to search for, for example `plumber in new york` |
| `ll` | Coordinates and zoom of the map, for example `@40.7455096,-74.0083012,14z` |
| `gl` | Two-letter country code, for example `us` |
| `hl` | Two-letter language code, for example `en` |
| `domain` | Google domain, for example `google.com` |
| `start` | Result offset for the next pages: `20`, `40` and so on. Needs `ll` |

All parameters are in the documentation: [search](https://docs.hasdata.com/apis/google-maps/search?utm_source=github&utm_medium=syndication&utm_campaign=google-maps-api).

## Response

Shortened:

```json
{
  "requestMetadata": {"id": "4fbbea66-df20-41af-a4f6-021f0804265b", "status": "ok"},
  "localResults": [
    {
      "position": 1,
      "title": "Plumbing NYC",
      "placeId": "ChIJ8cC2B8FZwokRsYomuk814m4",
      "phone": "(646) 580-7524",
      "address": "510 W 45th St Apt 11g, New York, NY 10036",
      "website": "https://plumbingnyc.com/",
      "openState": "Open 24 hours",
      "rating": 4.7,
      "reviews": 45,
      "type": "Plumber",
      "gpsCoordinates": {"latitude": 40.761699899999996, "longitude": -73.9948757}
    }
  ]
}
```

## Errors

The client throws an `Error` with the reason in `message` and the HTTP status in `statusCode`:

- **401**: the API key is wrong.
- **422**: a parameter is missing or invalid. The error also has `validationErrors`, a list with each field and the rule it broke.
- **429**: too many requests at the same time for your plan. Wait for a running request to finish, then try again.

```js
client.scrape({}).catch((error) => {
  console.log(error.statusCode, error.message);
  console.log(error.validationErrors);
});
```

## Free plan

The free plan includes 1,000 credits every month, no credit card required. See [plans and pricing](https://hasdata.com/prices?utm_source=github&utm_medium=syndication&utm_campaign=google-maps-api).

## Migrating from @scrapeit-cloud/google-maps-api

This package was `@scrapeit-cloud/google-maps-api`, formerly Scrape-It.Cloud. Your API key stays the same.

```bash
npm uninstall @scrapeit-cloud/google-maps-api
npm install google-maps-scraper-api
```

```js
// before
const GoogleMapsAPI = require('@scrapeit-cloud/google-maps-api');
// after
const GoogleMapsAPI = require('google-maps-scraper-api');
```

Version 2.0.0 calls the current API, so two things changed:

- The places are in `localResults` at the top level of the result, not in `locals`.
- The parameters are now `q` and `gl`. The old names `keyword`, `country` and `domain: 'com'` still work.

## License

MIT

HasData is an independent service and is not affiliated with, endorsed by, or sponsored by Google LLC. Google is a trademark of its respective owner.
