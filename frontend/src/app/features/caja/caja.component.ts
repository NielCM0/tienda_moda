import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector:'app-caja',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <h2 class="page-title mb-4">Caja</h2>
  <!-- SIN CAJA ABIERTA -->
  <div *ngIf="!cajaSesion" class="card border-0 shadow-sm" style="max-width:450px;margin:auto">
    <div class="card-body text-center p-5">
      <i class="bi bi-safe fs-1 text-muted"></i>
      <h5 class="mt-3">No hay caja abierta</h5>
      <div class="mb-3 mt-4"><label class="form-label">Monto de Apertura (S/)</label><input [(ngModel)]="montoApertura" type="number" class="form-control form-control-lg text-center" placeholder="0.00"></div>
      <button (click)="abrirCaja()" class="btn btn-success btn-lg w-100"><i class="bi bi-safe me-1"></i>Abrir Caja</button>
    </div>
  </div>
  <!-- CAJA ABIERTA -->
  <div *ngIf="cajaSesion">
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-card"><i class="bi bi-cash-coin" style="font-size:2rem;color:#6bab8e"></i><div><h5 class="text-muted small mb-0">Monto Apertura</h5><h2 class="fw-bold mb-0">S/ {{cajaSesion.montoApertura | number:'1.2-2'}}</h2></div></div></div>
      <div class="col-md-4"><div class="kpi-card"><i class="bi bi-clock" style="font-size:2rem;color:#0d6efd"></i><div><h5 class="text-muted small mb-0">Abierta desde</h5><h2 class="fw-bold mb-0" style="font-size:1.2rem">{{cajaSesion.fechaApertura | date:'HH:mm'}}</h2></div></div></div>
      <div class="col-md-4"><div class="kpi-card"><i class="bi bi-receipt" style="font-size:2rem;color:#ffc107"></i><div><h5 class="text-muted small mb-0">Estado</h5><h2 class="fw-bold mb-0 text-success">ABIERTA</h2></div></div></div>
    </div>
    <!-- Gastos -->
    <div class="card border-0 shadow-sm mb-4">
      <div class="card-header bg-white d-flex justify-content-between align-items-center">
        <span class="fw-semibold">Gastos de Caja</span>
        <button class="btn btn-sm btn-outline-danger" (click)="showGastoForm=!showGastoForm"><i class="bi bi-plus"></i> Registrar Gasto</button>
      </div>
      <div *ngIf="showGastoForm" class="card-body border-bottom">
        <div class="row g-2 align-items-end">
          <div class="col"><input [(ngModel)]="gastoDesc" class="form-control" placeholder="Descripción del gasto"></div>
          <div class="col-3"><input [(ngModel)]="gastoMonto" type="number" class="form-control" placeholder="Monto"></div>
          <div class="col-auto"><button (click)="registrarGasto()" class="btn btn-danger">Registrar</button></div>
        </div>
      </div>
      <div class="card-body p-0">
        <table class="table mb-0"><thead><tr><th>Descripción</th><th>Monto</th></tr></thead>
          <tbody>
            <tr *ngFor="let g of gastos"><td>{{g.descripcion}}</td><td>S/ {{g.monto | number:'1.2-2'}}</td></tr>
            <tr *ngIf="gastos.length===0"><td colspan="2" class="text-center py-2 text-muted">Sin gastos</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- Cerrar Caja -->
    <div class="card border-0 shadow-sm" style="max-width:400px">
      <div class="card-header bg-white fw-semibold">Cerrar Caja</div>
      <div class="card-body">
        <label class="form-label">Monto físico contado (S/)</label>
        <input [(ngModel)]="montoFisico" type="number" class="form-control mb-3">
        <button (click)="cerrarCaja()" class="btn btn-danger w-100"><i class="bi bi-safe me-1"></i>Cerrar Caja</button>
      </div>
    </div>
  </div>
</div>`
})
export class CajaComponent implements OnInit {
  cajaSesion:any=null;gastos:any[]=[];montoApertura=0;montoFisico=0;
  showGastoForm=false;gastoDesc='';gastoMonto=0;
  constructor(private api:ApiService,private auth:AuthService){}
  ngOnInit(){
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>('/caja/estado',{sucursalId:sid}).subscribe(r=>{
      if(r.success&&r.data){this.cajaSesion=r.data;this.cargarGastos();}
    });
  }
  abrirCaja(){
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.post<any>(`/caja/abrir?sucursalId=${sid}`,{montoApertura:this.montoApertura}).subscribe(r=>{if(r.success){this.cajaSesion=r.data;this.cargarGastos();}});
  }
  cargarGastos(){this.api.get<any>(`/caja/${this.cajaSesion.id}/gastos`).subscribe(r=>{if(r.success)this.gastos=r.data;});}
  registrarGasto(){
    this.api.post<any>(`/caja/${this.cajaSesion.id}/gastos`,{descripcion:this.gastoDesc,monto:this.gastoMonto}).subscribe(()=>{
      this.gastoDesc='';this.gastoMonto=0;this.showGastoForm=false;this.cargarGastos();
    });
  }
  cerrarCaja(){
    this.api.post<any>(`/caja/cerrar/${this.cajaSesion.id}`,{montoFisico:this.montoFisico}).subscribe(r=>{
      if(r.success){alert('Caja cerrada. Diferencia: S/ '+r.data.diferencia?.toFixed(2));this.cajaSesion=null;this.gastos=[];}
    });
  }
}