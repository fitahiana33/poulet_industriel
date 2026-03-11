import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuiviService } from '../../services/suivi.service';
import { SuiviLot } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Tableau de bord</h1>

    <div class="date-filter">
      <label>Date de référence :</label>
      <input type="date" [(ngModel)]="dateRef" (change)="charger()">
    </div>

    <div class="cards" *ngIf="lots.length > 0">
      <div class="card" *ngFor="let lot of lots">
        <h3>{{ lot.nomLot }}</h3>
        <p><strong>Race :</strong> {{ lot.nomRace }}</p>
        <p><strong>Âge :</strong> {{ lot.ageSemaines }} semaines</p>
        <p><strong>Poulets :</strong> {{ lot.nombreActuel }} / {{ lot.quantiteInitiale }}</p>
        <p><strong>Morts :</strong> {{ lot.totalMorts }}</p>
        <p><strong>Poids moyen :</strong> {{ lot.poidsMoyen | number:'1.0-1' }} g</p>
        <p><strong>Valeur lot :</strong> {{ lot.valeurVenteLot | number:'1.0-2' }} Ar</p>
        <p><strong>Œufs :</strong> {{ lot.totalOeufs }} (restants: {{ lot.oeufsRestants }})</p>
        <p><strong>Coût nourriture :</strong> {{ lot.coutNourriture | number:'1.0-2' }} Ar</p>
        <p class="benefice" [class.positif]="lot.benefice >= 0" [class.negatif]="lot.benefice < 0">
          <strong>Bénéfice :</strong> {{ lot.benefice | number:'1.0-2' }} Ar
        </p>
      </div>
    </div>

    <p *ngIf="lots.length === 0 && loaded" class="empty">Aucun lot trouvé pour cette date.</p>
  `,
  styles: [`
    h1 { margin-bottom: 16px; color: #1a1a2e; }
    .date-filter { margin-bottom: 20px; }
    .date-filter label { margin-right: 8px; font-weight: 600; }
    .date-filter input { padding: 6px 12px; border: 1px solid #ccc; border-radius: 4px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
    .card {
      background: #fff;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .card h3 { margin: 0 0 12px; color: #0f3460; }
    .card p { margin: 4px 0; font-size: 14px; }
    .benefice.positif { color: #27ae60; }
    .benefice.negatif { color: #e74c3c; }
    .empty { color: #999; font-style: italic; }
  `]
})
export class DashboardComponent implements OnInit {
  dateRef = new Date().toISOString().split('T')[0];
  lots: SuiviLot[] = [];
  loaded = false;

  constructor(private suiviService: SuiviService) {}

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.suiviService.getSuiviGlobal(this.dateRef).subscribe({
      next: (data: any) => {
        const lotsGlobal = data.lots || [];
        this.lots = [];
        this.loaded = false;
        if (lotsGlobal.length === 0) {
          this.loaded = true;
          return;
        }
        let count = 0;
        lotsGlobal.forEach((l: any) => {
          this.suiviService.getSuiviLot(l.idLot, this.dateRef).subscribe({
            next: suivi => {
              this.lots.push(suivi);
              count++;
              if (count === lotsGlobal.length) {
                this.loaded = true;
              }
            },
            error: err => {
              count++;
              if (count === lotsGlobal.length) this.loaded = true;
            }
          });
        });
      },
      error: err => {
        this.loaded = true;
        alert('Erreur chargement tableau de bord: ' + (err.error?.error || err.message));
      }
    });
  }
}
