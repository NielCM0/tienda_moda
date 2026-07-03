import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector:'app-compras',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="page-title mb-0">Compras</h2>
    <button class="btn btn-primary" (click)="showModal=true"><i class="bi bi-plus-lg me-1"></i>Nueva Compra</button>
  </div>
  <div class="card border-0 shadow-sm"><div class="card-body p-0">
    <table class="table mb-0">
      <thead><tr><th>#</th><th>Proveedor</th><th>Comprobante</th><th>Fecha</th><th>Total</th></tr></thead>
      <tbody>
        <tr *ngFor="let c of compras">
          <td>{{c.id}}</td><td>{{c.proveedor?.razonSocial}}</td><td>{{c.numeroComprobante}}</td>
          <td>{{c.fecha | date:'dd/MM/yyyy'}}</td><td>S/ {{c.total | number:'1.2-2'}}</td>
        </tr>
        <tr *ngIf="compras.length===0"><td colspan="5" class="text-center py-3 text-muted">Sin compras</td></tr>
      </tbody>
    </table>
  </div></div>
  <div *ngIf="showModal" class="modal show d-block" style="background:rgba(0,0,0,.5)">
    <div class="modal-dialog modal-lg"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Registrar Compra</h5><button class="btn-close" (click)="showModal=false"></button></div>
      <div class="modal-body">
        <div class="row g-3 mb-3">
          <div class="col-md-6"><label class="form-label">Proveedor</label>
            <select [(ngModel)]="proveedorId" class="form-select">
              <option *ngFor="let p of proveedores" [value]="p.id">{{p.razonSocial}}</option>
            </select>
          </div>
          <div class="col-md-6"><label class="form-label">Nº Comprobante</label><input [(ngModel)]="comprobante" class="form-control"></div>
        </div>
        <h6>Agregar Producto</h6>
        <div class="row g-2 mb-2">
          <div class="col-md-5"><select [(ngModel)]="selProd" (change)="cargarVariantes()" class="form-select"><option value="">-- Producto --</option><option *ngFor="let p of productos" [value]="p.id">{{p.nombre}}</option></select></div>
          <div class="col-md-3"><select [(ngModel)]="selVariante" class="form-select"><option value="">-- Variante --</option><option *ngFor="let v of variantesDispo" [value]="v.id">{{v.talla}}/{{v.color}}</option></select></div>
          <div class="col-md-2"><input [(ngModel)]="cantProd" type="number" class="form-control" placeholder="Cant"></div>
          <div class="col-md-2"><input [(ngModel)]="costoProd" type="number" class="form-control" placeholder="Costo"></div>
        </div>
        <button class="btn btn-sm btn-outline-primary mb-3" (click)="addItem()"><i class="bi bi-plus"></i> Agregar</button>
        <table class="table table-sm"><thead><tr><th>Variante</th><th>Cant</th><th>Costo</th><th>Sub</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let i of carrito;let idx=index"><td>{{i.nombre}}</td><td>{{i.cantidad}}</td><td>S/{{i.costo}}</td><td>S/{{i.cantidad*i.costo|number:'1.2-2'}}</td>
              <td><button class="btn btn-sm btn-outline-danger" (click)="carrito.splice(idx,1);calcTotal()"><i class="bi bi-x"></i></button></td>
            </tr>
          </tbody>
        </table>
        <div class="text-end fw-bold">Total: S/ {{total | number:'1.2-2'}}</div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="showModal=false">Cancelar</button>
        <button class="btn btn-primary" (click)="guardar()">Registrar Compra</button>
      </div>
    </div></div>
  </div>
</div>`
})
export class ComprasComponent implements OnInit {
  compras:any[]=[];proveedores:any[]=[];productos:any[]=[];variantesDispo:any[]=[];
  showModal=false;proveedorId:any='';comprobante='';
  selProd:any='';selVariante:any='';cantProd=1;costoProd=0;
  carrito:any[]=[];total=0;
  constructor(private api:ApiService,private auth:AuthService){}
  ngOnInit(){
    this.api.get<any>('/compras').subscribe(r=>{if(r.success)this.compras=r.data;});
    this.api.get<any>('/proveedores').subscribe(r=>{if(r.success){this.proveedores=r.data;if(this.proveedores.length)this.proveedorId=this.proveedores[0].id;}});
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>('/productos',{sucursalId:sid}).subscribe(r=>{if(r.success)this.productos=r.data;});
  }
  cargarVariantes(){
    if(!this.selProd)return;
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>(`/productos/${this.selProd}/variantes`,{sucursalId:sid}).subscribe(r=>{if(r.success)this.variantesDispo=r.data;});
  }
  addItem(){
    const prod=this.productos.find(p=>p.id==this.selProd);
    const vari=this.variantesDispo.find(v=>v.id==this.selVariante);
    if(!prod||!vari)return;
    this.carrito.push({varianteId:vari.id,nombre:prod.nombre+' '+vari.talla+'/'+vari.color,cantidad:this.cantProd,costo:this.costoProd});
    this.calcTotal();
  }
  calcTotal(){this.total=this.carrito.reduce((s,i)=>s+i.cantidad*i.costo,0);}
  guardar(){
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.post<any>('/compras',{proveedorId:this.proveedorId,comprobante:this.comprobante,total:this.total,sucursalId:sid,carrito:this.carrito}).subscribe(r=>{
      if(r.success){this.showModal=false;this.carrito=[];this.total=0;this.ngOnInit();}
    });
  }
}