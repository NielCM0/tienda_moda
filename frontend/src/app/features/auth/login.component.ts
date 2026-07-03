import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="min-vh-100 d-flex align-items-center justify-content-center" style="background:linear-gradient(135deg,#0d1b3e,#1a3a6e)">
  <div class="card shadow-lg" style="width:100%;max-width:420px;border-radius:1rem;border:0">
    <div class="card-body p-5">
      <div class="text-center mb-4">
        <i class="bi bi-bag-heart-fill" style="font-size:3rem;color:var(--primary)"></i>
        <h4 class="mt-2 fw-bold">Tienda Moda</h4>
        <p class="text-muted small">Sistema de gestión</p>
      </div>
      <div *ngIf="error" class="alert alert-danger py-2">{{error}}</div>
      <div class="mb-3">
        <label class="form-label fw-medium">Email</label>
        <input [(ngModel)]="email" type="email" class="form-control form-control-lg" placeholder="correo@ejemplo.com">
      </div>
      <div class="mb-4">
        <label class="form-label fw-medium">Contraseña</label>
        <input [(ngModel)]="password" type="password" class="form-control form-control-lg" placeholder="••••••••" (keyup.enter)="login()">
      </div>
      <button (click)="login()" [disabled]="loading" class="btn btn-primary btn-lg w-100">
        <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
        Ingresar
      </button>
    </div>
  </div>
</div>`
})
export class LoginComponent {
  email = ''; password = ''; loading = false; error = '';
  constructor(private auth: AuthService, private router: Router) {}
  login() {
    if(!this.email||!this.password){this.error='Complete los campos';return;}
    this.loading=true; this.error='';
    this.auth.login({email:this.email,password:this.password}).subscribe({
      next: () => this.router.navigate(['/']),
      error: (e) => { this.error=e.error?.message||'Credenciales inválidas'; this.loading=false; }
    });
  }
}