import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lot } from '../models/models';

@Injectable({ providedIn: 'root' })
export class LotService {
  private url = 'http://localhost:3000/api/lots';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Lot[]> {
    return this.http.get<Lot[]>(this.url);
  }

  getById(id: number): Observable<Lot> {
    return this.http.get<Lot>(`${this.url}/${id}`);
  }

  create(lot: Lot): Observable<Lot> {
    return this.http.post<Lot>(this.url, lot);
  }

  update(id: number, lot: Lot): Observable<any> {
    return this.http.put(`${this.url}/${id}`, lot);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
