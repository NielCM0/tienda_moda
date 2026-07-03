import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
<div class="d-flex">
  <nav class="sidebar">
    <div class="brand"><i class="bi bi-bag-heart-fill me-2"></i>Tienda Moda</div>
    <div class="flex-grow-1 overflow-auto py-2">
      <a routerLink="/dashboard" routerLinkActive="active" class="nav-link"><i class="bi bi-speedometer2"></i> Dashboard</a>
      <div class="px-3 py-1 text-white-50" style="font-size:.7rem;letter-spacing:1px;text-transform:uppercase;margin-top:.5rem">Ventas</div>
      <a routerLink="/ventas" routerLinkActive="active" class="nav-link"><i class="bi bi-cart3"></i> Punto de Venta</a>
      <a routerLink="/historial" routerLinkActive="active" class="nav-link"><i class="bi bi-receipt"></i> Historial</a>
      <a routerLink="/clientes" routerLinkActive="active" class="nav-link"><i class="bi bi-people"></i> Clientes</a>
      <div class="px-3 py-1 text-white-50" style="font-size:.7rem;letter-spacing:1px;text-transform:uppercase;margin-top:.5rem">Inventario</div>
      <a routerLink="/productos" routerLinkActive="active" class="nav-link"><i class="bi bi-box-seam"></i> Productos</a>
      <a routerLink="/categorias" routerLinkActive="active" class="nav-link"><i class="bi bi-tags"></i> Categorías</a>
      <a routerLink="/compras" routerLinkActive="active" class="nav-link"><i class="bi bi-truck"></i> Compras</a>
      <a routerLink="/proveedores" routerLinkActive="active" class="nav-link"><i class="bi bi-building"></i> Proveedores</a>
      <div class="px-3 py-1 text-white-50" style="font-size:.7rem;letter-spacing:1px;text-transform:uppercase;margin-top:.5rem">Administración</div>
      <a routerLink="/caja" routerLinkActive="active" class="nav-link"><i class="bi bi-safe"></i> Caja</a>
      <a routerLink="/reportes" routerLinkActive="active" class="nav-link"><i class="bi bi-bar-chart-line"></i> Reportes</a>
      <ng-container *ngIf="isAdmin">
        <a routerLink="/usuarios" routerLinkActive="active" class="nav-link"><i class="bi bi-person-badge"></i> Usuarios</a>
        <a routerLink="/sucursales" routerLinkActive="active" class="nav-link"><i class="bi bi-geo-alt"></i> Sucursales</a>
        <a routerLink="/empresa" routerLinkActive="active" class="nav-link"><i class="bi bi-gear"></i> Empresa</a>
      </ng-container>
    </div>
    <div class="p-3 border-top border-secondary">
      <div class="d-flex align-items-center gap-2 text-white mb-2">
        <i class="bi bi-person-circle fs-5"></i>
        <div><div class="fw-semibold" style="font-size:.85rem">{{user?.nombre}}</div>
        <div style="font-size:.75rem;color:rgba(255,255,255,.6)">{{user?.rol | titlecase}}</div></div>
      </div>
      <button (click)="logout()" class="btn btn-outline-light btn-sm w-100"><i class="bi bi-box-arrow-right me-1"></i>Salir</button>
    </div>
  </nav>
  <main class="main-content flex-grow-1"><router-outlet /></main>
</div>`
})
export class LayoutComponent {
  get user() { return this.auth.getUser(); }
  get isAdmin() { return this.auth.isAdmin(); }
  constructor(private auth: AuthService) {}
  logout() { this.auth.logout(); }
}