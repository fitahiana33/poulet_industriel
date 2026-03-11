import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MortService } from '../../services/mort.service';
import { LotService } from '../../services/lot.service';
import { MortAkoho, Lot } from '../../models/models';

@Component({
  selector: 'app-mortalites',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Gestion des Mortalités</h1>

    <div class="form-card">
      <h3>Enregistrer une mortalité</h3>
      <form (ngSubmit)="sauvegarder()">
        <div class="form-grid">
          <div class="form-group">
            <label>Lot</label>
            <select [(ngModel)]="form.idLot" name="idLot" required>
              <option *ngFor="let lot of lots" [value]="lot.idLot">{{ lot.nomLot }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Nombre de morts</label>
            <input type="number" [(ngModel)]="form.nombreMort" name="nombreMort" min="1" required>
          </div>
          <div class="form-group">
            <label>Date</label>
            <input type="date" [(ngModel)]="form.dateMort" name="dateMort" required>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Enregistrer</button>
        </div>
      </form>
    </div>

    <div class="table-card">
      <h3>Historique des mortalités</h3>
      <table>
        <thead>
          <tr>
            <th>Lot</th>
            <th>Nombre de morts</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let m of mortalites">
            <td>{{ m.nomLot }}</td>
            <td>{{ m.nombreMort }}</td>
            <td>{{ m.dateMort | date:'dd/MM/yyyy' }}</td>
            <td>
              <button class="btn btn-sm btn-danger" (click)="supprimer(m.idMort!)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h1 { color: #1a1a2e; margin-bottom: 16px; }
    .form-card, .table-card { background: #fff; padding: 20px; border-radius: 8px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-card h3, .table-card h3 { margin: 0 0 16px; color: #0f3460; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
    .form-group input, .form-group select { padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
    .form-actions { margin-top: 16px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f8f9fa; font-weight: 600; }
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn-primary { background: #0f3460; color: #fff; }
    .btn-danger { background: #e74c3c; color: #fff; }
    .btn-sm { padding: 4px 10px; font-size: 12px; }
  `]
})
export class MortalitesComponent implements OnInit {
  mortalites: MortAkoho[] = [];
  lots: Lot[] = [];
  form: MortAkoho = { idLot: 0, dateMort: new Date().toISOString().split('T')[0], nombreMort: 0 };

  constructor(private mortService: MortService, private lotService: LotService) {}

  ngOnInit() {
    this.charger();
    this.lotService.getAll().subscribe({
      next: data => this.lots = data,
      error: err => alert('Erreur chargement lots: ' + (err.error?.error || err.message))
    });
  }

  charger() {
    this.mortService.getAll().subscribe({
      next: data => this.mortalites = data,
      error: err => alert('Erreur chargement mortalités: ' + (err.error?.error || err.message))
    });
  }

  sauvegarder() {
    const data = { ...this.form, idLot: Number(this.form.idLot) };
    this.mortService.create(data).subscribe({
      next: () => {
        this.charger();
        this.form = { idLot: 0, dateMort: new Date().toISOString().split('T')[0], nombreMort: 0 };
      },
      error: err => alert('Erreur enregistrement: ' + (err.error?.error || err.message))
    });
  }

  supprimer(id: number) {
    if (confirm('Supprimer cette mortalité ?')) {
      this.mortService.delete(id).subscribe({
        next: () => this.charger(),
        error: err => alert('Erreur suppression: ' + (err.error?.error || err.message))
      });
    }
  }
}
