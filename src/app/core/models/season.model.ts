export interface Season {
  name: string;
  url: string;
  year: number;
}

export interface SeasonsResponse {
  championships: Season[];
  limit: number;
  offset: number;
  totalResults: number;
}
