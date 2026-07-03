import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector:'app-proveedores',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Proveedores</h2>
    <button class="btn btn-primary" (click)="abrir()"><i class="bi bi-plus-lg me-1"></i>Nuevo</button>
  </div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>RUC</th><th>Razón Social</th><th>Teléfono</th><th>Correo</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let p of proveedores"><td>{{p.ruc}}</td><td>{{p.razonSocial}}</td><td>{{p.telefono}}</td><td>{{p.correo}}</td>
          <td><button class="btn btn-sm btn-outline-primary" (click)="editar(p)"><i class="bi bi-pencil"></i></button></td>
        </tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Proveedor</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="mb-2"><label class="form-label">RUC</label><input [(ngModel)]="form.ruc" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Razón Social *</label><input [(ngModel)]="form.razonSocial" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Teléfono</label><input [(ngModel)]="form.telefono" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Correo</label><input [(ngModel)]="form.correo" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Dirección</label><input [(ngModel)]="form.direccion" class="form-control"></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
        <button class="btn btn-primary" (click)="guardar()">Guardar</button>
      </div>
    </div></div>
  </div>
</div>`
})
export class ProveedoresComponent implements OnInit {
  proveedores:any[]=[];showModal=false;editId:any=null;
  form:any={ruc:'',razonSocial:'',telefono:'',correo:'',direccion:''};
  constructor(private api:ApiService){}
  ngOnInit(){this.api.get<any>('/proveedores').subscribe(r=>{if(r.success)this.proveedores=r.data;});}
  abrir(){this.editId=null;this.form={ruc:'',razonSocial:'',telefono:'',correo:'',direccion:''};this.showModal=true;}
  editar(p:any){this.editId=p.id;this.form={...p};this.showModal=true;}
  guardar(){
    const r=this.editId?this.api.put<any>(`/proveedores/${this.editId}`,this.form):this.api.post<any>('/proveedores',this.form);
    r.subscribe(()=>{this.showModal=false;this.ngOnInit();});
  }
}