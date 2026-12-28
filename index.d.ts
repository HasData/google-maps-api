declare class GoogleMapsAPI {
  constructor(apiKey: string);

  scrape(params: GoogleMapsAPI.SearchParams): Promise<GoogleMapsAPI.SearchResponse>;
}

declare namespace GoogleMapsAPI {
  type SearchParams = {
    q?: string
    /** Old name of q */
    keyword?: string
    gl?: string
    /** Old name of gl */
    country?: string
    hl?: string
    domain?: string
    start?: number
    ll?: string
  }

  type SearchResponse = {
    requestMetadata: Record<string, any>
    localResults?: Array<Record<string, any>>
    [key: string]: any
  }
}

export = GoogleMapsAPI;
