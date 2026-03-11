import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuiviService } from '../../services/suivi.service';
import { LotService } from '../../services/lot.service';
import { RaceService } from '../../services/race.service';
import { SuiviLot, Lot, Race } from '../../models/models';

@Component({
  selector: 'app-suivi',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Suivi par Date</h1>

    <div class="form-card">
      <h3>Consulter la situation</h3>
      <div class="form-grid">
        <div class="form-group">
          <label>Lot</label>
          <select [(ngModel)]="selectedLot" name="selectedLot">
            <option value="0">-- Tous les lots --</option>
            <option *ngFor="let lot of lots" [value]="lot.idLot">{{ lot.nomLot }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Date de référence</label>
          <input type="date" [(ngModel)]="dateRef" name="dateRef">
        </div>
        <div class="form-group" style="justify-content: flex-end;">
          <button class="btn btn-primary" (click)="consulter()">Consulter</button>
        </div>
      </div>
    </div>

    <!-- Détail d'un lot -->
    <div class="detail-card" *ngIf="suiviDetail">
      <h3>{{ suiviDetail.nomLot }} — {{ suiviDetail.nomRace }}</h3>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">Date d'entrée</span>
          <span class="value">{{ suiviDetail.dateEntree | date:'dd/MM/yyyy' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Âge actuel</span>
          <span class="value">{{ suiviDetail.ageSemaines }} semaines</span>
        </div>
        <div class="detail-item">
          <span class="label">Quantité initiale</span>
          <span class="value">{{ suiviDetail.quantiteInitiale }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Nombre actuel</span>
          <span class="value">{{ suiviDetail.nombreActuel }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Morts</span>
          <span class="value danger">{{ suiviDetail.totalMorts }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Vendus</span>
          <span class="value">{{ suiviDetail.totalPouletsVendus }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Poids moyen</span>
          <span class="value">{{ suiviDetail.poidsMoyen | number:'1.0-1' }} g</span>
        </div>
        <div class="detail-item">
          <span class="label">Prix d'achat total</span>
          <span class="value">{{ suiviDetail.prixAchatTotal | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item">
          <span class="label">Coût nourriture</span>
          <span class="value">{{ suiviDetail.coutNourriture | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item">
          <span class="label">Valeur du lot (vente)</span>
          <span class="value success">{{ suiviDetail.valeurVenteLot | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item">
          <span class="label">Œufs produits</span>
          <span class="value">{{ suiviDetail.totalOeufs }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Œufs éclos</span>
          <span class="value">{{ suiviDetail.totalOeufsEclos }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Œufs restants</span>
          <span class="value">{{ suiviDetail.oeufsRestants }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Valeur œufs restants</span>
          <span class="value">{{ suiviDetail.valeurOeufs | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item">
          <span class="label">Revenu poulets vendus</span>
          <span class="value">{{ suiviDetail.totalRevenuPoulet | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item">
          <span class="label">Revenu œufs vendus</span>
          <span class="value">{{ suiviDetail.totalRevenuOeuf | number:'1.0-2' }} Ar</span>
        </div>
        <div class="detail-item full-width">
          <span class="label">Bénéfice estimé</span>
          <span class="value big" [class.success]="suiviDetail.benefice >= 0" [class.danger]="suiviDetail.benefice < 0">
            {{ suiviDetail.benefice | number:'1.0-2' }} Ar
          </span>
        </div>
      </div>
    </div>

    <!-- Calculateur de poids -->
    <div class="form-card">
      <h3>Calculer le poids d'un poulet</h3>
      <div class="form-grid">
        <div class="form-group">
          <label>Race</label>
          <select [(ngModel)]="poidsForm.idRace" name="poidsRace">
            <option *ngFor="let r of races" [value]="r.idRace">{{ r.nomRace }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Date début nourriture</label>
          <input type="date" [(ngModel)]="poidsForm.dateDebut" name="poidsDateDebut">
        </div>
        <div class="form-group">
          <label>Date fin nourriture</label>
          <input type="date" [(ngModel)]="poidsForm.dateFin" name="poidsDateFin">
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" (click)="calculerPoids()">Calculer</button>
      </div>

      <div class="detail-card" *ngIf="resultatPoids" style="margin-top:16px;">
        <h3>Résultat — {{ resultatPoids.nomRace }}</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="label">Durée</span>
            <span class="value">{{ resultatPoids.nombreSemaines }} semaines</span>
          </div>
          <div class="detail-item">
            <span class="label">Poids exact</span>
            <span class="value success big">{{ resultatPoids.poidsGrammes }} g ({{ resultatPoids.poidsKg }} kg)</span>
          </div>
          <div class="detail-item">
            <span class="label">Nourriture consommée</span>
            <span class="value">{{ resultatPoids.consommationTotaleGram }} g</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Liste globale -->
    <div class="table-card" *ngIf="lotsGlobal.length > 0 && !suiviDetail">
      <h3>Tous les lots au {{ dateRef | date:'dd/MM/yyyy' }}</h3>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Race</th>
            <th>Date entrée</th>
            <th>Quantité</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let l of lotsGlobal">
            <td>{{ l.nomLot }}</td>
            <td>{{ l.nomRace }}</td>
            <td>{{ l.dateEntree | date:'dd/MM/yyyy' }}</td>
            <td>{{ l.quantiteInitiale }}</td>
            <td>
              <span class="badge" [class.actif]="!l.estVendu" [class.vendu]="l.estVendu">{{ l.estVendu ? 'Vendu' : 'Actif' }}</span>
              <span class="badge eclosion" *ngIf="l.lotParent">Éclosion</span>
            </td>
            <td>
              <button class="btn btn-sm btn-info" (click)="voirDetail(l.idLot)">Détails</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h1 { color: #1a1a2e; margin-bottom: 16px; }
    .form-card, .table-card, .detail-card { background: #fff; padding: 20px; border-radius: 8px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-card h3, .table-card h3, .detail-card h3 { margin: 0 0 16px; color: #0f3460; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; align-items: end; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
    .form-group input, .form-group select { padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
    .detail-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .detail-item { display: flex; flex-direction: column; }
    .detail-item .label { font-size: 12px; color: #666; font-weight: 600; text-transform: uppercase; }
    .detail-item .value { font-size: 18px; font-weight: 700; margin-top: 4px; }
    .detail-item .value.big { font-size: 24px; }
    .detail-item .value.success { color: #27ae60; }
    .detail-item .value.danger { color: #e74c3c; }
    .detail-item.full-width { grid-column: 1 / -1; text-align: center; padding: 16px 0; border-top: 2px solid #eee; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f8f9fa; font-weight: 600; }
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn-primary { background: #0f3460; color: #fff; }
    .btn-info { background: #3498db; color: #fff; }
    .btn-sm { padding: 4px 10px; font-size: 12px; }
    .badge { padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
    .badge.actif { background: #d4edda; color: #155724; }
    .badge.vendu { background: #f8d7da; color: #721c24; }
    .badge.eclosion { background: #fff3cd; color: #856404; margin-left: 4px; }
  `]
})
export class SuiviComponent implements OnInit {
  lots: Lot[] = [];
  races: Race[] = [];
  dateRef = new Date().toISOString().split('T')[0];
  selectedLot = '0';
  suiviDetail: SuiviLot | null = null;
  lotsGlobal: any[] = [];

  poidsForm = { idRace: 0, dateDebut: '', dateFin: '' };
  resultatPoids: any = null;

  constructor(private suiviService: SuiviService, private lotService: LotService, private raceService: RaceService) {}

  ngOnInit() {
    this.lotService.getAll().subscribe({
      next: data => this.lots = data,
      error: err => alert('Erreur chargement lots: ' + (err.error?.error || err.message))
    });
    this.raceService.getAll().subscribe({
      next: data => this.races = data,
      error: err => alert('Erreur chargement races: ' + (err.error?.error || err.message))
    });
  }

  consulter() {
    this.suiviDetail = null;
    this.lotsGlobal = [];

    if (this.selectedLot !== '0') {
      this.voirDetail(Number(this.selectedLot));
    } else {
      this.suiviService.getSuiviGlobal(this.dateRef).subscribe({
        next: (data: any) => this.lotsGlobal = data.lots || [],
        error: err => alert('Erreur chargement suivi: ' + (err.error?.error || err.message))
      });
    }
  }

  voirDetail(idLot: number) {
    this.suiviService.getSuiviLot(idLot, this.dateRef).subscribe({
      next: data => {
        this.suiviDetail = data;
        this.lotsGlobal = [];
      },
      error: err => alert('Erreur chargement détails: ' + (err.error?.error || err.message))
    });
  }

  calculerPoids() {
    if (!this.poidsForm.idRace || !this.poidsForm.dateDebut || !this.poidsForm.dateFin) {
      alert('Veuillez remplir tous les champs (race, date début, date fin)');
      return;
    }
    this.suiviService.getPoidsPoule(Number(this.poidsForm.idRace), this.poidsForm.dateDebut, this.poidsForm.dateFin).subscribe({
      next: data => this.resultatPoids = data,
      error: err => alert('Erreur calcul poids: ' + (err.error?.error || err.message))
    });
  }
}
