import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SuiviLot } from '../models/models';

@Injectable({ providedIn: 'root' })
export class SuiviService {
  private url = 'http://localhost:3000/api/suivi';

  constructor(private http: HttpClient) {}

  getSuiviLot(idLot: number, date?: string): Observable<SuiviLot> {
    const params = date ? `?date=${date}` : '';
    return this.http.get<SuiviLot>(`${this.url}/lot/${idLot}${params}`);
  }

  getSuiviGlobal(date?: string): Observable<any> {
    const params = date ? `?date=${date}` : '';
    return this.http.get(`${this.url}/global${params}`);
  }

  getPoidsPoule(idRace: number, dateDebut: string, dateFin: string): Observable<any> {
    return this.http.get(`${this.url}/poids?idRace=${idRace}&dateDebut=${dateDebut}&dateFin=${dateFin}`);
  }
}
