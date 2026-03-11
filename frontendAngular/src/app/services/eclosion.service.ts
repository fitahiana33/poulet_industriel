import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Eclosion } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EclosionService {
  private url = 'http://localhost:3000/api/eclosions';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Eclosion[]> {
    return this.http.get<Eclosion[]>(this.url);
  }

  create(eclosion: Partial<Eclosion>): Observable<any> {
    return this.http.post(this.url, eclosion);
  }
}
