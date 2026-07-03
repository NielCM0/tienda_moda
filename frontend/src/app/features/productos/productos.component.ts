import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Productos</h2>
    <button class="btn btn-primary" (click)="abrirModal()"><i class="bi bi-plus-lg me-1"></i>Nuevo Producto</button>
  </div>
  <div class="card border-0 shadow-sm">
    <div class="card-body p-0">
      <table class="table mb-0">
        <thead><tr><th>Nombre</th><th>Categoría</th><th>P. Compra</th><th>P. Venta</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          <tr *ngFor="let p of productos">
            <td class="fw-medium">{{p.nombre}}</td>
            <td><span class="badge bg-secondary">{{p.categoriaNombre}}</span></td>
            <td>S/ {{p.precioCompra | number:'1.2-2'}}</td>
            <td>S/ {{p.precioVenta | number:'1.2-2'}}</td>
            <td [class]="p.stockTotal<=5?'text-danger fw-bold':''">{{p.stockTotal}}</td>
            <td><span [class]="p.activo?'badge bg-success':'badge bg-danger'">{{p.activo?'Activo':'Inactivo'}}</span></td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1" (click)="editar(p)"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm" [class]="p.activo?'btn-outline-danger':'btn-outline-success'" (click)="toggleEstado(p)">
                <i class="bi" [class]="p.activo?'bi-toggle-on':'bi-toggle-off'"></i>
              </button>
            </td>
          </tr>
          <tr *ngIf="productos.length===0"><td colspan="7" class="text-center py-4 text-muted">No hay productos registrados</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Modal -->
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{editId?'Editar':'Nuevo'}} Producto</h5>
          <button class="btn-close" (click)="showModal=false"></button>
        </div>
        <div class="modal-body">
          <div class="row g-3">
            <div class="col-md-6"><label class="form-label">Nombre *</label><input [(ngModel)]="form.nombre" class="form-control" placeholder="Nombre del producto"></div>
            <div class="col-md-6"><label class="form-label">Categoría *</label>
              <select [(ngModel)]="form.categoriaId" class="form-select">
                <option *ngFor="let c of categorias" [value]="c.id">{{c.nombre}}</option>
              </select>
            </div>
            <div class="col-md-4"><label class="form-label">Precio Compra</label><input [(ngModel)]="form.precioCompra" type="number" class="form-control"></div>
            <div class="col-md-4"><label class="form-label">Precio Venta *</label><input [(ngModel)]="form.precioVenta" type="number" class="form-control"></div>
            <div class="col-md-4"><label class="form-label">Código Barras</label><input [(ngModel)]="form.codigoBarrasBase" class="form-control"></div>
            <div class="col-12"><label class="form-label">Descripción</label><textarea [(ngModel)]="form.descripcion" class="form-control" rows="2"></textarea></div>
          </div>
          <hr>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="mb-0">Variantes (Talla / Color)</h6>
            <button class="btn btn-sm btn-outline-primary" (click)="addVariante()"><i class="bi bi-plus"></i> Agregar</button>
          </div>
          <div *ngFor="let v of form.variantes; let i=index" class="row g-2 mb-2 align-items-center">
            <div class="col"><input [(ngModel)]="v.talla" class="form-control form-control-sm" placeholder="Talla (S, M, L...)"></div>
            <div class="col"><input [(ngModel)]="v.color" class="form-control form-control-sm" placeholder="Color"></div>
            <div class="col"><input [(ngModel)]="v.stock" type="number" class="form-control form-control-sm" placeholder="Stock inicial"></div>
            <div class="col-auto"><button class="btn btn-sm btn-outline-danger" (click)="removeVariante(i)"><i class="bi bi-trash"></i></button></div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardar()" [disabled]="saving">
            <span *ngIf="saving" class="spinner-border spinner-border-sm me-1"></span>Guardar
          </button>
        </div>
      </div>
    </div>
  </div>
</div>`
})
export class ProductosComponent implements OnInit {
  productos: any[] = []; categorias: any[] = [];
  showModal = false; editId: any = null; saving = false;
  form: any = {nombre:'',categoriaId:'',precioCompra:0,precioVenta:0,codigoBarrasBase:'',descripcion:'',variantes:[]};
  constructor(private api: ApiService, private auth: AuthService) {}
  ngOnInit() { this.cargar(); this.api.get<any>('/categorias/activas').subscribe(r=>{ if(r.success) this.categorias=r.data; }); }
  cargar() { const sid=this.auth.getUser()?.sucursalId??1; this.api.get<any>('/productos',{sucursalId:sid}).subscribe(r=>{ if(r.success) this.productos=r.data; }); }
  abrirModal() { this.editId=null; this.form={nombre:'',categoriaId:this.categorias[0]?.id,precioCompra:0,precioVenta:0,codigoBarrasBase:'',descripcion:'',variantes:[]}; this.showModal=true; }
  editar(p: any) { this.editId=p.id; this.form={...p,categoriaId:p.categoriaId,variantes:[]}; this.showModal=true; }
  addVariante() { this.form.variantes.push({talla:'',color:'',stock:0}); }
  removeVariante(i: number) { this.form.variantes.splice(i,1); }
  guardar() {
    this.saving=true;
    const payload={...this.form, sucursalId:this.auth.getUser()?.sucursalId??1};
    const req = this.editId ? this.api.put<any>(`/productos/${this.editId}`,payload) : this.api.post<any>('/productos',payload);
    req.subscribe({next:()=>{this.saving=false;this.showModal=false;this.cargar();}, error:()=>this.saving=false});
  }
  toggleEstado(p: any) { this.api.patch<any>(`/productos/${p.id}/estado?activo=${!p.activo}`).subscribe(()=>this.cargar()); }
}