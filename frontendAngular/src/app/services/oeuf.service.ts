import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Oeuf } from '../models/models';

@Injectable({ providedIn: 'root' })
export class OeufService {
  private url = 'http://localhost:3000/api/oeufs';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Oeuf[]> {
    return this.http.get<Oeuf[]>(this.url);
  }

  getByLot(idLot: number): Observable<Oeuf[]> {
    return this.http.get<Oeuf[]>(`${this.url}/lot/${idLot}`);
  }

  create(oeuf: Oeuf): Observable<Oeuf> {
    return this.http.post<Oeuf>(this.url, oeuf);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
