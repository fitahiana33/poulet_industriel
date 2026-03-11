import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <nav class="sidebar">
        <div class="sidebar-header">
          <h2>🐔 Élevage Poulet</h2>
        </div>
        <ul class="nav-list">
          <li><a routerLink="/dashboard" routerLinkActive="active">📊 Tableau de bord</a></li>
          <li><a routerLink="/races" routerLinkActive="active">🧬 Races</a></li>
          <li><a routerLink="/lots" routerLinkActive="active">📦 Lots</a></li>
          <li><a routerLink="/mortalites" routerLinkActive="active">💀 Mortalités</a></li>
          <li><a routerLink="/oeufs" routerLinkActive="active">🥚 Œufs</a></li>
          <li><a routerLink="/eclosions" routerLinkActive="active">🐣 Éclosions</a></li>
          <li><a routerLink="/ventes" routerLinkActive="active">💰 Ventes</a></li>
          <li><a routerLink="/suivi" routerLinkActive="active">📈 Suivi par date</a></li>
        </ul>
      </nav>
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      height: 100vh;
    }
    .sidebar {
      width: 240px;
      background: #1a1a2e;
      color: #eee;
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }
    .sidebar-header {
      padding: 20px 16px;
      border-bottom: 1px solid #333;
    }
    .sidebar-header h2 {
      margin: 0;
      font-size: 18px;
    }
    .nav-list {
      list-style: none;
      margin: 0;
      padding: 12px 0;
    }
    .nav-list li a {
      display: block;
      padding: 12px 20px;
      color: #ccc;
      text-decoration: none;
      font-size: 14px;
      transition: background 0.2s;
    }
    .nav-list li a:hover {
      background: #16213e;
      color: #fff;
    }
    .nav-list li a.active {
      background: #0f3460;
      color: #fff;
      border-left: 3px solid #e94560;
    }
    .main-content {
      flex: 1;
      padding: 24px;
      overflow-y: auto;
      background: #f5f5f5;
    }
  `]
})
export class LayoutComponent {}
