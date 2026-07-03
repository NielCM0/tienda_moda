import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector:'app-historial',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <h2 class="page-title mb-4">Historial de Ventas</h2>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>#</th><th>Fecha</th><th>Cliente</th><th>Vendedor</th><th>Total</th><th>Estado</th><th>Acción</th></tr></thead>
      <tbody>
        <tr *ngFor="let v of ventas">
          <td class="fw-bold">{{v.id | number:'6.0-0'}}</td>
          <td>{{v.fecha | date:'dd/MM/yyyy HH:mm'}}</td>
          <td>{{v.cliente?.nombre}}</td>
          <td>{{v.usuario?.nombre}}</td>
          <td>S/ {{v.total | number:'1.2-2'}}</td>
          <td><span [class]="v.estado==='completada'?'badge bg-success':'badge bg-danger'">{{v.estado}}</span></td>
          <td>
            <button *ngIf="v.estado==='completada'&&isAdmin" class="btn btn-sm btn-outline-danger" (click)="anularVenta(v)"><i class="bi bi-x-circle"></i> Anular</button>
          </td>
        </tr>
        <tr *ngIf="ventas.length===0"><td colspan="7" class="text-center py-3 text-muted">Sin ventas registradas</td></tr>
      </tbody>
    </table>
  </div></div>
</div>`
})
export class HistorialComponent implements OnInit {
  ventas:any[]=[];
  get isAdmin(){return this.auth.isAdmin();}
  constructor(private api:ApiService,private auth:AuthService){}
  ngOnInit(){
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>('/ventas',{sucursalId:sid}).subscribe(r=>{if(r.success)this.ventas=r.data;});
  }
  anularVenta(v:any){
    const motivo=prompt('Motivo de anulación:');
    if(!motivo)return;
    this.api.patch<any>(`/ventas/${v.id}/anular`,{motivo}).subscribe(()=>this.ngOnInit());
  }
}