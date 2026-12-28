# Changelog

## 2.0.0

- Fixed: every request returned 404, because the client called an old address.
- Changed: the places are in `localResults` at the top level of the result.
- Renamed: `@scrapeit-cloud/google-maps-api` is now `google-maps-scraper-api`.
- Fixed: the TypeScript types now compile and match the module.
- Changed: errors carry `statusCode` and `validationErrors`.
- Added: a request timeout of 300 seconds.
