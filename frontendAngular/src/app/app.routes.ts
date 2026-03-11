import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RacesComponent } from './pages/races/races.component';
import { LotsComponent } from './pages/lots/lots.component';
import { MortalitesComponent } from './pages/mortalites/mortalites.component';
import { OeufsComponent } from './pages/oeufs/oeufs.component';
import { EclosionsComponent } from './pages/eclosions/eclosions.component';
import { VentesComponent } from './pages/ventes/ventes.component';
import { SuiviComponent } from './pages/suivi/suivi.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'races', component: RacesComponent },
      { path: 'lots', component: LotsComponent },
      { path: 'mortalites', component: MortalitesComponent },
      { path: 'oeufs', component: OeufsComponent },
      { path: 'eclosions', component: EclosionsComponent },
      { path: 'ventes', component: VentesComponent },
      { path: 'suivi', component: SuiviComponent },
    ]
  }
];
