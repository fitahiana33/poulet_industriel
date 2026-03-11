import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Race, RaceCroissance } from '../models/models';

@Injectable({ providedIn: 'root' })
export class RaceService {
  private url = 'http://localhost:3000/api/races';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Race[]> {
    return this.http.get<Race[]>(this.url);
  }

  getById(id: number): Observable<{ race: Race; croissance: RaceCroissance[] }> {
    return this.http.get<{ race: Race; croissance: RaceCroissance[] }>(`${this.url}/${id}`);
  }

  create(race: Race): Observable<Race> {
    return this.http.post<Race>(this.url, race);
  }

  update(id: number, race: Race): Observable<any> {
    return this.http.put(`${this.url}/${id}`, race);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  addCroissance(idRace: number, data: Partial<RaceCroissance>): Observable<RaceCroissance> {
    return this.http.post<RaceCroissance>(`${this.url}/${idRace}/croissance`, data);
  }

  deleteCroissance(idCroissance: number): Observable<any> {
    return this.http.delete(`${this.url}/croissance/${idCroissance}`);
  }
}
