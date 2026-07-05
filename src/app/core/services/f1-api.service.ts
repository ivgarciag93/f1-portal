import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SeasonsResponse } from '../models/season.model';
import { DriversResponse } from '../models/driver.model';
import { TeamsResponse } from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class F1ApiService {
  private readonly baseUrl = '/v1/f1-api';

  constructor(private http: HttpClient) {}

  getSeasons(limit: number = 10, offset: number = 0): Observable<SeasonsResponse> {
    const params = new HttpParams().set('limit', limit).set('offset', offset);
    return this.http.get<SeasonsResponse>(`${this.baseUrl}/seasons`, { params });
  }

  getCurrentDrivers(limit: number = 10, offset: number = 0): Observable<DriversResponse> {
    const params = new HttpParams().set('limit', limit).set('offset', offset);
    return this.http.get<DriversResponse>(`${this.baseUrl}/drivers/current`, { params });
  }

  getCurrentTeams(limit: number = 10, offset: number = 0): Observable<TeamsResponse> {
    const params = new HttpParams().set('limit', limit).set('offset', offset);
    return this.http.get<TeamsResponse>(`${this.baseUrl}/teams/current`, { params });
  }
}
