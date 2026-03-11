import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EclosionService } from '../../services/eclosion.service';
import { LotService } from '../../services/lot.service';
import { Eclosion, Lot } from '../../models/models';

@Component({
  selector: 'app-eclosions',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Gestion des Éclosions</h1>

    <div class="form-card">
      <h3>Nouvelle éclosion</h3>
      <form (ngSubmit)="sauvegarder()">
        <div class="form-grid">
          <div class="form-group">
            <label>Lot d'origine</label>
            <select [(ngModel)]="form.idLotOrigine" name="idLotOrigine" required>
              <option *ngFor="let lot of lots" [value]="lot.idLot">{{ lot.nomLot }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Date d'éclosion</label>
            <input type="date" [(ngModel)]="form.dateEclosion" name="dateEclosion" required>
          </div>
          <div class="form-group">
            <label>Nombre d'œufs utilisés</label>
            <input type="number" [(ngModel)]="form.nombreOeufUtilise" name="nombreOeufUtilise" min="1" required>
          </div>
          <div class="form-group">
            <label>Nombre de poussins obtenus</label>
            <input type="number" [(ngModel)]="form.nombrePoussin" name="nombrePoussin" min="1" required>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Enregistrer l'éclosion</button>
        </div>
      </form>
    </div>

    <div class="table-card">
      <h3>Historique des éclosions</h3>
      <table>
        <thead>
          <tr>
            <th>Lot d'origine</th>
            <th>Date</th>
            <th>Œufs utilisés</th>
            <th>Poussins obtenus</th>
            <th>Nouveau lot</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let e of eclosions">
            <td>{{ e.nomLotOrigine }}</td>
            <td>{{ e.dateEclosion | date:'dd/MM/yyyy' }}</td>
            <td>{{ e.nombreOeufUtilise }}</td>
            <td>{{ e.nombrePoussin }}</td>
            <td>{{ e.nomLotCree || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h1 { color: #1a1a2e; margin-bottom: 16px; }
    .form-card, .table-card { background: #fff; padding: 20px; border-radius: 8px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-card h3, .table-card h3 { margin: 0 0 16px; color: #0f3460; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 12px; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
    .form-group input, .form-group select { padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
    .form-actions { margin-top: 16px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f8f9fa; font-weight: 600; }
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn-primary { background: #0f3460; color: #fff; }
  `]
})
export class EclosionsComponent implements OnInit {
  eclosions: Eclosion[] = [];
  lots: Lot[] = [];
  form: Partial<Eclosion> = {
    idLotOrigine: 0,
    dateEclosion: new Date().toISOString().split('T')[0],
    nombreOeufUtilise: 0,
    nombrePoussin: 0
  };

  constructor(private eclosionService: EclosionService, private lotService: LotService) {}

  ngOnInit() {
    this.charger();
    this.lotService.getAll().subscribe({
      next: data => this.lots = data,
      error: err => alert('Erreur chargement lots: ' + (err.error?.error || err.message))
    });
  }

  charger() {
    this.eclosionService.getAll().subscribe({
      next: data => this.eclosions = data,
      error: err => alert('Erreur chargement éclosions: ' + (err.error?.error || err.message))
    });
  }

  sauvegarder() {
    const data = { ...this.form, idLotOrigine: Number(this.form.idLotOrigine) };
    this.eclosionService.create(data).subscribe({
      next: () => {
        this.charger();
        this.lotService.getAll().subscribe(data => this.lots = data);
        this.form = {
          idLotOrigine: 0,
          dateEclosion: new Date().toISOString().split('T')[0],
          nombreOeufUtilise: 0,
          nombrePoussin: 0
        };
      },
      error: err => alert('Erreur enregistrement: ' + (err.error?.error || err.message))
    });
  }
}
