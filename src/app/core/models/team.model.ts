export interface Team {
  driverWins: number;
  name: string;
  nationality: string;
  teamWins: number;
  year: number;
}

export interface TeamsResponse {
  teams: Team[];
  limit: number;
  offset: number;
  totalResults: number;
}
