import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector:'app-reportes',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <h2 class="page-title mb-4">Reportes</h2>
  <div class="card border-0 shadow-sm mb-4">
    <div class="card-header bg-white fw-semibold">Kardex de Movimientos</div>
    <div class="card-body">
      <div class="row g-2 mb-3">
        <div class="col-md-6">
          <select [(ngModel)]="productoId" class="form-select">
            <option value="">-- Selecciona un producto --</option>
            <option *ngFor="let p of productos" [value]="p.id">{{p.nombre}}</option>
          </select>
        </div>
        <div class="col-auto">
          <button (click)="cargarKardex()" class="btn btn-primary"><i class="bi bi-search me-1"></i>Ver Kardex</button>
        </div>
      </div>
      <table class="table table-sm mb-0">
        <thead><tr><th>Fecha</th><th>Tipo</th><th>Variante</th><th>Cantidad</th><th>Descripción</th></tr></thead>
        <tbody>
          <tr *ngFor="let k of kardex">
            <td>{{k.fecha | date:'dd/MM/yyyy HH:mm'}}</td>
            <td><span [class]="k.tipo==='entrada'?'badge bg-success':'badge bg-danger'">{{k.tipo}}</span></td>
            <td>{{k.variante?.talla}} / {{k.variante?.color}}</td>
            <td>{{k.cantidad}}</td>
            <td>{{k.descripcion}}</td>
          </tr>
          <tr *ngIf="kardex.length===0"><td colspan="5" class="text-center py-3 text-muted">Selecciona un producto para ver movimientos</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`
})
export class ReportesComponent implements OnInit {
  productos:any[]=[];kardex:any[]=[];productoId:any='';
  constructor(private api:ApiService,private auth:AuthService){}
  ngOnInit(){
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>('/productos',{sucursalId:sid}).subscribe(r=>{if(r.success)this.productos=r.data;});
  }
  cargarKardex(){
    if(!this.productoId)return;
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>(`/reportes/kardex/${this.productoId}`,{sucursalId:sid}).subscribe(r=>{if(r.success)this.kardex=r.data;});
  }
}