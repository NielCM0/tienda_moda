import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector:'app-sucursales',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Sucursales</h2>
    <button class="btn btn-primary" (click)="abrir()"><i class="bi bi-plus-lg me-1"></i>Nueva</button>
  </div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>Nombre</th><th>Dirección</th><th>Teléfono</th><th>Estado</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let s of sucursales"><td>{{s.nombre}}</td><td>{{s.direccion}}</td><td>{{s.telefono}}</td>
          <td><span [class]="s.activo?'badge bg-success':'badge bg-danger'">{{s.activo?'Activa':'Inactiva'}}</span></td>
          <td><button class="btn btn-sm btn-outline-primary" (click)="editar(s)"><i class="bi bi-pencil"></i></button></td>
        </tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Sucursal</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="mb-2"><label class="form-label">Nombre *</label><input [(ngModel)]="form.nombre" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Dirección</label><input [(ngModel)]="form.direccion" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Teléfono</label><input [(ngModel)]="form.telefono" class="form-control"></div>
        <div class="mb-2 form-check"><input [(ngModel)]="form.activo" type="checkbox" class="form-check-input" id="activo"><label class="form-check-label" for="activo">Activa</label></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
        <button class="btn btn-primary" (click)="guardar()">Guardar</button>
      </div>
    </div></div>
  </div>
</div>`
})
export class SucursalesComponent implements OnInit {
  sucursales:any[]=[];showModal=false;editId:any=null;
  form:any={nombre:'',direccion:'',telefono:'',activo:true};
  constructor(private api:ApiService){}
  ngOnInit(){this.api.get<any>('/sucursales').subscribe(r=>{if(r.success)this.sucursales=r.data;});}
  abrir(){this.editId=null;this.form={nombre:'',direccion:'',telefono:'',activo:true};this.showModal=true;}
  editar(s:any){this.editId=s.id;this.form={...s};this.showModal=true;}
  guardar(){
    const r=this.editId?this.api.put<any>(`/sucursales/${this.editId}`,this.form):this.api.post<any>('/sucursales',this.form);
    r.subscribe(()=>{this.showModal=false;this.ngOnInit();});
  }
}