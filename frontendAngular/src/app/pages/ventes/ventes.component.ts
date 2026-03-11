import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VenteService } from '../../services/vente.service';
import { LotService } from '../../services/lot.service';
import { RaceService } from '../../services/race.service';
import { VentePoulet, VenteOeuf, Lot, Race } from '../../models/models';

@Component({
  selector: 'app-ventes',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Gestion des Ventes</h1>

    <div class="tabs">
      <button [class.active]="tab === 'poulets'" (click)="tab = 'poulets'">Vente de Poulets</button>
      <button [class.active]="tab === 'oeufs'" (click)="tab = 'oeufs'">Vente d'Œufs</button>
    </div>

    <!-- Vente Poulets -->
    <div *ngIf="tab === 'poulets'">
      <div class="form-card">
        <h3>Vendre des poulets</h3>
        <form (ngSubmit)="vendrePoulets()">
          <div class="form-grid">
            <div class="form-group">
              <label>Lot</label>
              <select [(ngModel)]="ventePouletForm.idLot" name="idLot" required>
                <option *ngFor="let lot of lots" [value]="lot.idLot">{{ lot.nomLot }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Date de vente</label>
              <input type="date" [(ngModel)]="ventePouletForm.dateVente" name="dateVente" required>
            </div>
            <div class="form-group">
              <label>Quantité</label>
              <input type="number" [(ngModel)]="ventePouletForm.quantite" name="quantite" min="1" required>
            </div>
            <div class="form-group">
              <label>Prix unitaire</label>
              <input type="number" [(ngModel)]="ventePouletForm.prixUnitaire" name="prixUnitaire" step="0.01" required>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Enregistrer la vente</button>
          </div>
        </form>
      </div>

      <div class="table-card">
        <h3>Historique des ventes de poulets</h3>
        <table>
          <thead>
            <tr>
              <th>Lot</th>
              <th>Date</th>
              <th>Quantité</th>
              <th>Prix unitaire</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let v of ventesPoulets">
              <td>{{ v.nomLot }}</td>
              <td>{{ v.dateVente | date:'dd/MM/yyyy' }}</td>
              <td>{{ v.quantite }}</td>
              <td>{{ v.prixUnitaire | number:'1.0-2' }} Ar</td>
              <td>{{ v.quantite * v.prixUnitaire | number:'1.0-2' }} Ar</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Vente Œufs -->
    <div *ngIf="tab === 'oeufs'">
      <div class="form-card">
        <h3>Vendre des œufs</h3>
        <form (ngSubmit)="vendreOeufs()">
          <div class="form-grid">
            <div class="form-group">
              <label>Lot</label>
              <select [(ngModel)]="venteOeufForm.idLot" name="idLot" required>
                <option *ngFor="let lot of lots" [value]="lot.idLot">{{ lot.nomLot }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Date de vente</label>
              <input type="date" [(ngModel)]="venteOeufForm.dateVente" name="dateVente" required>
            </div>
            <div class="form-group">
              <label>Quantité</label>
              <input type="number" [(ngModel)]="venteOeufForm.quantite" name="quantite" min="1" required>
            </div>
            <div class="form-group">
              <label>Prix unitaire</label>
              <input type="number" [(ngModel)]="venteOeufForm.prixUnitaire" name="prixUnitaire" step="0.01" required>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Enregistrer la vente</button>
          </div>
        </form>
      </div>

      <div class="table-card">
        <h3>Historique des ventes d'œufs</h3>
        <table>
          <thead>
            <tr>
              <th>Lot</th>
              <th>Date</th>
              <th>Quantité</th>
              <th>Prix unitaire</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let v of ventesOeufs">
              <td>{{ v.nomLot }}</td>
              <td>{{ v.dateVente | date:'dd/MM/yyyy' }}</td>
              <td>{{ v.quantite }}</td>
              <td>{{ v.prixUnitaire | number:'1.0-2' }} Ar</td>
              <td>{{ v.quantite * v.prixUnitaire | number:'1.0-2' }} Ar</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    h1 { color: #1a1a2e; margin-bottom: 16px; }
    .tabs { display: flex; gap: 8px; margin-bottom: 16px; }
    .tabs button { padding: 10px 20px; border: 1px solid #ddd; background: #fff; cursor: pointer; border-radius: 4px; font-size: 14px; }
    .tabs button.active { background: #0f3460; color: #fff; border-color: #0f3460; }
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
export class VentesComponent implements OnInit {
  tab = 'poulets';
  lots: Lot[] = [];
  ventesPoulets: VentePoulet[] = [];
  ventesOeufs: VenteOeuf[] = [];

  ventePouletForm: VentePoulet = { idLot: 0, dateVente: new Date().toISOString().split('T')[0], quantite: 0, prixUnitaire: 0 };
  venteOeufForm: VenteOeuf = { idLot: 0, dateVente: new Date().toISOString().split('T')[0], quantite: 0, prixUnitaire: 0 };

  constructor(private venteService: VenteService, private lotService: LotService) {}

  ngOnInit() {
    this.lotService.getAll().subscribe({
      next: data => this.lots = data,
      error: err => alert('Erreur chargement lots: ' + (err.error?.error || err.message))
    });
    this.charger();
  }

  charger() {
    this.venteService.getVentesPoulets().subscribe({
      next: data => this.ventesPoulets = data,
      error: err => alert('Erreur chargement ventes poulets: ' + (err.error?.error || err.message))
    });
    this.venteService.getVentesOeufs().subscribe({
      next: data => this.ventesOeufs = data,
      error: err => alert('Erreur chargement ventes œufs: ' + (err.error?.error || err.message))
    });
  }

  vendrePoulets() {
    const data = { ...this.ventePouletForm, idLot: Number(this.ventePouletForm.idLot) };
    this.venteService.vendrePoulets(data).subscribe({
      next: () => {
        this.charger();
        this.ventePouletForm = { idLot: 0, dateVente: new Date().toISOString().split('T')[0], quantite: 0, prixUnitaire: 0 };
      },
      error: err => alert('Erreur vente poulets: ' + (err.error?.error || err.message))
    });
  }

  vendreOeufs() {
    const data = { ...this.venteOeufForm, idLot: Number(this.venteOeufForm.idLot) };
    this.venteService.vendreOeufs(data).subscribe({
      next: () => {
        this.charger();
        this.venteOeufForm = { idLot: 0, dateVente: new Date().toISOString().split('T')[0], quantite: 0, prixUnitaire: 0 };
      },
      error: err => alert('Erreur vente œufs: ' + (err.error?.error || err.message))
    });
  }
}
