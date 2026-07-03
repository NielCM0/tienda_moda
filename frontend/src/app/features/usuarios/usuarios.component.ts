import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector:'app-usuarios',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Usuarios</h2>
    <button class="btn btn-primary" (click)="abrir()"><i class="bi bi-plus-lg me-1"></i>Nuevo</button>
  </div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Sucursal</th><th>Estado</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let u of usuarios">
          <td>{{u.nombre}}</td><td>{{u.email}}</td>
          <td><span [class]="u.rol==='admin'?'badge badge-admin':'badge badge-vendedor'">{{u.rol}}</span></td>
          <td>{{u.sucursal?.nombre}}</td>
          <td><span [class]="u.activo?'badge bg-success':'badge bg-danger'">{{u.activo?'Activo':'Inactivo'}}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary me-1" (click)="editar(u)"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm" [class]="u.activo?'btn-outline-danger':'btn-outline-success'" (click)="toggleEstado(u)">
              <i [class]="u.activo?'bi bi-person-x':'bi bi-person-check'"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">{{editId?'Editar':'Nuevo'}} Usuario</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="mb-2"><label class="form-label">Nombre</label><input [(ngModel)]="form.nombre" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Email</label><input [(ngModel)]="form.email" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Contraseña {{editId?'(dejar vacío para no cambiar)':''}}</label><input [(ngModel)]="form.password" type="password" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Rol</label>
          <select [(ngModel)]="form.rol" class="form-select"><option value="admin">Admin</option><option value="vendedor">Vendedor</option></select>
        </div>
        <div class="mb-2"><label class="form-label">Sucursal</label>
          <select [(ngModel)]="form.sucursalId" class="form-select">
            <option *ngFor="let s of sucursales" [value]="s.id">{{s.nombre}}</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
        <button class="btn btn-primary" (click)="guardar()">Guardar</button>
      </div>
    </div></div>
  </div>
</div>`
})
export class UsuariosComponent implements OnInit {
  usuarios:any[]=[];sucursales:any[]=[];showModal=false;editId:any=null;
  form:any={nombre:'',email:'',password:'',rol:'vendedor',sucursalId:1};
  constructor(private api:ApiService){}
  ngOnInit(){
    this.api.get<any>('/usuarios').subscribe(r=>{if(r.success)this.usuarios=r.data;});
    this.api.get<any>('/sucursales').subscribe(r=>{if(r.success)this.sucursales=r.data;});
  }
  abrir(){this.editId=null;this.form={nombre:'',email:'',password:'',rol:'vendedor',sucursalId:1};this.showModal=true;}
  editar(u:any){this.editId=u.id;this.form={nombre:u.nombre,email:u.email,password:'',rol:u.rol,sucursalId:u.sucursal?.id};this.showModal=true;}
  guardar(){
    const r=this.editId?this.api.put<any>(`/usuarios/${this.editId}`,this.form):this.api.post<any>('/usuarios',this.form);
    r.subscribe(()=>{this.showModal=false;this.ngOnInit();});
  }
  toggleEstado(u:any){this.api.patch<any>(`/usuarios/${u.id}/estado?activo=${!u.activo}`).subscribe(()=>this.ngOnInit());}
}