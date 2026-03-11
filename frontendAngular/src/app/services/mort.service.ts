import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MortAkoho } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MortService {
  private url = 'http://localhost:3000/api/morts';

  constructor(private http: HttpClient) {}

  getAll(): Observable<MortAkoho[]> {
    return this.http.get<MortAkoho[]>(this.url);
  }

  getByLot(idLot: number): Observable<MortAkoho[]> {
    return this.http.get<MortAkoho[]>(`${this.url}/lot/${idLot}`);
  }

  create(mort: MortAkoho): Observable<MortAkoho> {
    return this.http.post<MortAkoho>(this.url, mort);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
