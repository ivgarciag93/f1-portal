export interface Driver {
  birthday: string;
  name: string;
  nationality: string;
  number: number;
  teamId: string;
}

export interface DriversResponse {
  drivers: Driver[];
  limit: number;
  offset: number;
  totalResults: number;
}
