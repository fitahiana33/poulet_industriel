import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RaceService } from '../../services/race.service';
import { Race, RaceCroissance } from '../../models/models';

@Component({
  selector: 'app-races',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Gestion des Races</h1>

    <!-- Formulaire -->
    <div class="form-card">
      <h3>{{ editMode ? 'Modifier la race' : 'Nouvelle race' }}</h3>
      <form (ngSubmit)="sauvegarder()">
        <div class="form-grid">
          <div class="form-group">
            <label>Nom de la race</label>
            <input type="text" [(ngModel)]="form.nomRace" name="nomRace" required>
          </div>
          <div class="form-group">
            <label>Prix vente poulet (unité)</label>
            <input type="number" [(ngModel)]="form.prixVentePoulet" name="prixVentePoulet" required>
          </div>
          <div class="form-group">
            <label>Prix poulet par gramme</label>
            <input type="number" [(ngModel)]="form.prixPouletParGram" name="prixPouletParGram" step="0.01" required>
          </div>
          <div class="form-group">
            <label>Prix nourriture par gramme</label>
            <input type="number" [(ngModel)]="form.prixNourritureParGram" name="prixNourritureParGram" step="0.01" required>
          </div>
          <div class="form-group">
            <label>Prix d'un œuf</label>
            <input type="number" [(ngModel)]="form.prixOeuf" name="prixOeuf" step="0.01" required>
          </div>
          <div class="form-group">
            <label>Temps d'incubation (jours)</label>
            <input type="number" [(ngModel)]="form.tempsIncubation" name="tempsIncubation">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">{{ editMode ? 'Modifier' : 'Ajouter' }}</button>
          <button type="button" class="btn btn-secondary" *ngIf="editMode" (click)="annuler()">Annuler</button>
        </div>
      </form>
    </div>

    <!-- Liste des races -->
    <div class="table-card">
      <h3>Liste des races</h3>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prix vente</th>
            <th>Prix/g poulet</th>
            <th>Prix/g nourriture</th>
            <th>Prix œuf</th>
            <th>Incubation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let race of races">
            <td>{{ race.nomRace }}</td>
            <td>{{ race.prixVentePoulet }}</td>
            <td>{{ race.prixPouletParGram }}</td>
            <td>{{ race.prixNourritureParGram }}</td>
            <td>{{ race.prixOeuf }}</td>
            <td>{{ race.tempsIncubation || '-' }} j</td>
            <td>
              <button class="btn btn-sm btn-info" (click)="voirCroissance(race)">Croissance</button>
              <button class="btn btn-sm btn-warning" (click)="modifier(race)">Modifier</button>
              <button class="btn btn-sm btn-danger" (click)="supprimer(race.idRace!)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Tableau de croissance -->
    <div class="table-card" *ngIf="raceSelectionnee">
      <h3>Croissance de {{ raceSelectionnee.nomRace }}</h3>

      <div class="form-inline">
        <input type="number" [(ngModel)]="croissanceForm.semaine" placeholder="Semaine" min="0">
        <input type="number" [(ngModel)]="croissanceForm.variationPoids" placeholder="Variation poids (g)" step="0.01">
        <input type="number" [(ngModel)]="croissanceForm.nourritureGram" placeholder="Nourriture (g)" step="0.01">
        <button class="btn btn-primary" (click)="ajouterCroissance()">Ajouter</button>
        <button class="btn btn-secondary" (click)="raceSelectionnee = null">Fermer</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Semaine</th>
            <th>Variation poids (g)</th>
            <th>Nourriture (g)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of croissances">
            <td>{{ c.semaine }}</td>
            <td>{{ c.variationPoids }}</td>
            <td>{{ c.nourritureGram || '-' }}</td>
            <td>
              <button class="btn btn-sm btn-danger" (click)="supprimerCroissance(c.idCroissance!)">Supprimer</button>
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
    .form-inline { display: flex; gap: 8px; margin-bottom: 12px; align-items: center; }
    .form-inline input { padding: 6px 10px; border: 1px solid #ddd; border-radius: 4px; width: 140px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f8f9fa; font-weight: 600; color: #333; }
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn-primary { background: #0f3460; color: #fff; }
    .btn-secondary { background: #6c757d; color: #fff; }
    .btn-warning { background: #f39c12; color: #fff; }
    .btn-danger { background: #e74c3c; color: #fff; }
    .btn-info { background: #3498db; color: #fff; }
    .btn-sm { padding: 4px 10px; font-size: 12px; margin-right: 4px; }
  `]
})
export class RacesComponent implements OnInit {
  races: Race[] = [];
  form: Race = this.emptyForm();
  editMode = false;
  editId = 0;

  raceSelectionnee: Race | null = null;
  croissances: RaceCroissance[] = [];
  croissanceForm = { semaine: 0, variationPoids: 0, nourritureGram: 0 };

  constructor(private raceService: RaceService) {}

  ngOnInit() {
    this.charger();
  }

  emptyForm(): Race {
    return { nomRace: '', prixVentePoulet: 0, prixPouletParGram: 0, prixNourritureParGram: 0, prixOeuf: 0, tempsIncubation: 21 };
  }

  charger() {
    this.raceService.getAll().subscribe({
      next: data => this.races = data,
      error: err => alert('Erreur chargement races: ' + (err.error?.error || err.message))
    });
  }

  sauvegarder() {
    if (this.editMode) {
      this.raceService.update(this.editId, this.form).subscribe({
        next: () => { this.charger(); this.annuler(); },
        error: err => alert('Erreur modification: ' + (err.error?.error || err.message))
      });
    } else {
      this.raceService.create(this.form).subscribe({
        next: () => { this.charger(); this.form = this.emptyForm(); },
        error: err => alert('Erreur création: ' + (err.error?.error || err.message))
      });
    }
  }

  modifier(race: Race) {
    this.form = { ...race };
    this.editMode = true;
    this.editId = race.idRace!;
  }

  annuler() {
    this.form = this.emptyForm();
    this.editMode = false;
    this.editId = 0;
  }

  supprimer(id: number) {
    if (confirm('Supprimer cette race ?')) {
      this.raceService.delete(id).subscribe({
        next: () => this.charger(),
        error: err => alert('Erreur suppression: ' + (err.error?.error || err.message))
      });
    }
  }

  voirCroissance(race: Race) {
    this.raceSelectionnee = race;
    this.raceService.getById(race.idRace!).subscribe({
      next: data => this.croissances = data.croissance,
      error: err => alert('Erreur chargement croissance: ' + (err.error?.error || err.message))
    });
  }

  ajouterCroissance() {
    this.raceService.addCroissance(this.raceSelectionnee!.idRace!, this.croissanceForm).subscribe({
      next: () => {
        this.voirCroissance(this.raceSelectionnee!);
        this.croissanceForm = { semaine: 0, variationPoids: 0, nourritureGram: 0 };
      },
      error: err => alert('Erreur ajout croissance: ' + (err.error?.error || err.message))
    });
  }

  supprimerCroissance(id: number) {
    this.raceService.deleteCroissance(id).subscribe({
      next: () => this.voirCroissance(this.raceSelectionnee!),
      error: err => alert('Erreur suppression croissance: ' + (err.error?.error || err.message))
    });
  }
}
