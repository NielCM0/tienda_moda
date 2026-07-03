import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector: 'app-clientes', standalone: true, imports: [CommonModule, FormsModule],
  template: `
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Clientes</h2>
    <button class="btn btn-primary" (click)="abrir()"><i class="bi bi-plus-lg me-1"></i>Nuevo Cliente</button>
  </div>
  <div class="card border-0 shadow-sm mb-3"><div class="card-body py-2">
    <input [(ngModel)]="busq" (ngModelChange)="cargar()" class="form-control" placeholder="Buscar por nombre o documento...">
  </div></div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>Nombre</th><th>Documento</th><th>Teléfono</th><th>Correo</th><th>Acciones</th></tr></thead>
      <tbody>
        <tr *ngFor="let c of clientes"><td>{{c.nombre}}</td><td>{{c.documento}}</td><td>{{c.telefono}}</td><td>{{c.correo}}</td>
          <td><button class="btn btn-sm btn-outline-primary" (click)="editar(c)"><i class="bi bi-pencil"></i></button></td>
        </tr>
        <tr *ngIf="clientes.length===0"><td colspan="5" class="text-center py-3 text-muted">Sin resultados</td></tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">{{editId?'Editar':'Nuevo'}} Cliente</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="mb-2"><label class="form-label">Nombre *</label><input [(ngModel)]="form.nombre" class="form-control"></div>
        <div class="mb-2"><label class="form-label">DNI/RUC</label><input [(ngModel)]="form.documento" class="form-control"></div>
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
export class ClientesComponent implements OnInit {
  clientes: any[]=[];busq='';showModal=false;editId:any=null;
  form:any={nombre:'',documento:'',telefono:'',correo:'',direccion:''};
  constructor(private api:ApiService){}
  ngOnInit(){this.cargar();}
  cargar(){this.api.get<any>('/clientes',{q:this.busq}).subscribe(r=>{if(r.success)this.clientes=r.data;});}
  abrir(){this.editId=null;this.form={nombre:'',documento:'',telefono:'',correo:'',direccion:''};this.showModal=true;}
  editar(c:any){this.editId=c.id;this.form={...c};this.showModal=true;}
  guardar(){
    const req=this.editId?this.api.put<any>(`/clientes/${this.editId}`,this.form):this.api.post<any>('/clientes',this.form);
    req.subscribe(()=>{this.showModal=false;this.cargar();});
  }
}