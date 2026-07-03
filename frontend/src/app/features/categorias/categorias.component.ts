import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector:'app-categorias',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Categorías</h2>
    <button class="btn btn-primary" (click)="abrir()"><i class="bi bi-plus-lg me-1"></i>Nueva</button>
  </div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>Nombre</th><th>Descripción</th><th>Estado</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let c of categorias">
          <td>{{c.nombre}}</td><td>{{c.descripcion}}</td>
          <td><span [class]="c.activo?'badge bg-success':'badge bg-danger'">{{c.activo?'Activa':'Inactiva'}}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary me-1" (click)="editar(c)"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm" [class]="c.activo?'btn-outline-danger':'btn-outline-success'" (click)="toggleEstado(c)">
              <i [class]="c.activo?'bi bi-toggle-on':'bi bi-toggle-off'"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Categoría</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="mb-2"><label class="form-label">Nombre *</label><input [(ngModel)]="form.nombre" class="form-control"></div>
        <div class="mb-2"><label class="form-label">Descripción</label><textarea [(ngModel)]="form.descripcion" class="form-control" rows="2"></textarea></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
        <button class="btn btn-primary" (click)="guardar()">Guardar</button>
      </div>
    </div></div>
  </div>
</div>`
})
export class CategoriasComponent implements OnInit {
  categorias:any[]=[];showModal=false;editId:any=null;form:any={nombre:'',descripcion:''};
  constructor(private api:ApiService){}
  ngOnInit(){this.api.get<any>('/categorias').subscribe(r=>{if(r.success)this.categorias=r.data;});}
  abrir(){this.editId=null;this.form={nombre:'',descripcion:''};this.showModal=true;}
  editar(c:any){this.editId=c.id;this.form={...c};this.showModal=true;}
  guardar(){
    const r=this.editId?this.api.put<any>(`/categorias/${this.editId}`,this.form):this.api.post<any>('/categorias',this.form);
    r.subscribe(()=>{this.showModal=false;this.ngOnInit();});
  }
  toggleEstado(c:any){this.api.patch<any>(`/categorias/${c.id}/estado?activo=${!c.activo}`).subscribe(()=>this.ngOnInit());}
}