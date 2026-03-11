import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LotService } from '../../services/lot.service';
import { RaceService } from '../../services/race.service';
import { Lot, Race } from '../../models/models';

@Component({
  selector: 'app-lots',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Gestion des Lots</h1>

    <div class="form-card">
      <h3>{{ editMode ? 'Modifier le lot' : 'Nouveau lot' }}</h3>
      <form (ngSubmit)="sauvegarder()">
        <div class="form-grid">
          <div class="form-group">
            <label>Nom du lot</label>
            <input type="text" [(ngModel)]="form.nomLot" name="nomLot" required>
          </div>
          <div class="form-group">
            <label>Race</label>
            <select [(ngModel)]="form.idRace" name="idRace" required>
              <option *ngFor="let r of races" [value]="r.idRace">{{ r.nomRace }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Date d'entrée</label>
            <input type="date" [(ngModel)]="form.dateEntree" name="dateEntree" required>
          </div>
          <div class="form-group">
            <label>Âge initial (semaines)</label>
            <input type="number" [(ngModel)]="form.ageInitial" name="ageInitial" min="0">
          </div>
          <div class="form-group">
            <label>Quantité initiale</label>
            <input type="number" [(ngModel)]="form.quantiteInitiale" name="quantiteInitiale" min="1" required>
          </div>
          <div class="form-group">
            <label>Prix d'achat total</label>
            <input type="number" [(ngModel)]="form.prixAchatTotal" name="prixAchatTotal" step="0.01">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">{{ editMode ? 'Modifier' : 'Ajouter' }}</button>
          <button type="button" class="btn btn-secondary" *ngIf="editMode" (click)="annuler()">Annuler</button>
        </div>
      </form>
    </div>

    <div class="table-card">
      <h3>Liste des lots</h3>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Race</th>
            <th>Date entrée</th>
            <th>Âge init.</th>
            <th>Quantité</th>
            <th>Prix achat</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let lot of lots">
            <td>{{ lot.nomLot }}</td>
            <td>{{ lot.nomRace }}</td>
            <td>{{ lot.dateEntree | date:'dd/MM/yyyy' }}</td>
            <td>{{ lot.ageInitial }} sem.</td>
            <td>{{ lot.quantiteInitiale }}</td>
            <td>{{ lot.prixAchatTotal | number:'1.0-2' }} Ar</td>
            <td>
              <span class="badge" [class.vendu]="lot.estVendu" [class.actif]="!lot.estVendu">
                {{ lot.estVendu ? 'Vendu' : 'Actif' }}
              </span>
              <span class="badge eclosion" *ngIf="lot.lotParent">Éclosion</span>
            </td>
            <td>
              <button class="btn btn-sm btn-warning" (click)="modifier(lot)">Modifier</button>
              <button class="btn btn-sm btn-danger" (click)="supprimer(lot.idLot!)">Supprimer</button>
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
    .form-actions { margin-top: 16px; display: flex; gap: 8px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f8f9fa; font-weight: 600; }
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn-primary { background: #0f3460; color: #fff; }
    .btn-secondary { background: #6c757d; color: #fff; }
    .btn-warning { background: #f39c12; color: #fff; }
    .btn-danger { background: #e74c3c; color: #fff; }
    .btn-sm { padding: 4px 10px; font-size: 12px; margin-right: 4px; }
    .badge { padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
    .badge.actif { background: #d4edda; color: #155724; }
    .badge.vendu { background: #f8d7da; color: #721c24; }
    .badge.eclosion { background: #fff3cd; color: #856404; margin-left: 4px; }
  `]
})
export class LotsComponent implements OnInit {
  lots: Lot[] = [];
  races: Race[] = [];
  form: Lot = this.emptyForm();
  editMode = false;
  editId = 0;

  constructor(private lotService: LotService, private raceService: RaceService) {}

  ngOnInit() {
    this.charger();
    this.raceService.getAll().subscribe({
      next: data => this.races = data,
      error: err => alert('Erreur chargement races: ' + (err.error?.error || err.message))
    });
  }

  emptyForm(): Lot {
    return { nomLot: '', idRace: 0, dateEntree: new Date().toISOString().split('T')[0], ageInitial: 0, quantiteInitiale: 0, prixAchatTotal: 0 };
  }

  charger() {
    this.lotService.getAll().subscribe({
      next: data => this.lots = data,
      error: err => alert('Erreur chargement lots: ' + (err.error?.error || err.message))
    });
  }

  sauvegarder() {
    const data = { ...this.form, idRace: Number(this.form.idRace) };
    if (this.editMode) {
      this.lotService.update(this.editId, data).subscribe({
        next: () => { this.charger(); this.annuler(); },
        error: err => alert('Erreur modification: ' + (err.error?.error || err.message))
      });
    } else {
      this.lotService.create(data).subscribe({
        next: () => { this.charger(); this.form = this.emptyForm(); },
        error: err => alert('Erreur création: ' + (err.error?.error || err.message))
      });
    }
  }

  modifier(lot: Lot) {
    this.form = { ...lot, dateEntree: new Date(lot.dateEntree).toISOString().split('T')[0] };
    this.editMode = true;
    this.editId = lot.idLot!;
  }

  annuler() {
    this.form = this.emptyForm();
    this.editMode = false;
  }

  supprimer(id: number) {
    if (confirm('Supprimer ce lot ?')) {
      this.lotService.delete(id).subscribe({
        next: () => this.charger(),
        error: err => alert('Erreur suppression: ' + (err.error?.error || err.message))
      });
    }
  }
}
