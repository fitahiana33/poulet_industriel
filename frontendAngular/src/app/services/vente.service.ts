import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VentePoulet, VenteOeuf } from '../models/models';

@Injectable({ providedIn: 'root' })
export class VenteService {
  private url = 'http://localhost:3000/api/ventes';

  constructor(private http: HttpClient) {}

  getVentesPoulets(): Observable<VentePoulet[]> {
    return this.http.get<VentePoulet[]>(`${this.url}/poulets`);
  }

  vendrePoulets(vente: VentePoulet): Observable<VentePoulet> {
    return this.http.post<VentePoulet>(`${this.url}/poulets`, vente);
  }

  getVentesOeufs(): Observable<VenteOeuf[]> {
    return this.http.get<VenteOeuf[]>(`${this.url}/oeufs`);
  }

  vendreOeufs(vente: VenteOeuf): Observable<VenteOeuf> {
    return this.http.post<VenteOeuf>(`${this.url}/oeufs`, vente);
  }
}
