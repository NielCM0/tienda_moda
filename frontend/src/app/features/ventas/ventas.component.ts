import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector:'app-ventas',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <h2 class="page-title mb-4">Punto de Venta</h2>
  <div class="row g-4">
    <!-- Productos -->
    <div class="col-lg-7">
      <div class="card border-0 shadow-sm mb-3"><div class="card-body py-2">
        <input [(ngModel)]="busqProd" (ngModelChange)="buscarProductos()" class="form-control" placeholder="Buscar producto...">
      </div></div>
      <div class="card border-0 shadow-sm"><div class="card-body p-0" style="max-height:400px;overflow:auto">
        <table class="table mb-0">
          <thead><tr><th>Producto</th><th>Variante</th><th>Stock</th><th>Precio</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let v of variantes">
              <td>{{v.productoNombre}}</td><td>{{v.talla}} / {{v.color}}</td>
              <td [class]="v.stockActual<=0?'text-danger':''">{{v.stockActual}}</td>
              <td>S/ {{v.precio | number:'1.2-2'}}</td>
              <td><button class="btn btn-sm btn-primary" (click)="agregarCarrito(v)" [disabled]="v.stockActual<=0"><i class="bi bi-cart-plus"></i></button></td>
            </tr>
            <tr *ngIf="variantes.length===0"><td colspan="5" class="text-center py-3 text-muted">Busca un producto</td></tr>
          </tbody>
        </table>
      </div></div>
    </div>
    <!-- Carrito -->
    <div class="col-lg-5">
      <div class="card border-0 shadow-sm">
        <div class="card-header bg-secondary text-white fw-semibold">🛒 Carrito</div>
        <div class="card-body p-0" style="max-height:300px;overflow:auto">
          <table class="table mb-0">
            <tbody>
              <tr *ngFor="let item of carrito; let i=index">
                <td><div class="fw-medium" style="font-size:.9rem">{{item.nombre}}</div><small class="text-muted">{{item.talla}}/{{item.color}}</small></td>
                <td style="width:80px"><input [(ngModel)]="item.cantidad" type="number" min="1" class="form-control form-control-sm" (change)="calcTotal()"></td>
                <td>S/ {{item.precio*item.cantidad | number:'1.2-2'}}</td>
                <td><button class="btn btn-sm btn-outline-danger" (click)="quitarItem(i)"><i class="bi bi-x"></i></button></td>
              </tr>
              <tr *ngIf="carrito.length===0"><td colspan="4" class="text-center py-3 text-muted">Carrito vacío</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-footer">
          <div class="d-flex justify-content-between mb-2"><span class="fw-semibold">Cliente:</span>
            <select [(ngModel)]="clienteId" class="form-select form-select-sm" style="width:60%">
              <option *ngFor="let c of clientes" [value]="c.id">{{c.nombre}}</option>
            </select>
          </div>
          <div class="d-flex justify-content-between fw-bold fs-5 mb-3">
            <span>TOTAL</span><span class="text-primary">S/ {{total | number:'1.2-2'}}</span>
          </div>
          <button class="btn btn-success w-100 btn-lg" (click)="cobrar()" [disabled]="carrito.length===0||saving">
            <span *ngIf="saving" class="spinner-border spinner-border-sm me-1"></span>
            <i class="bi bi-check-circle me-1"></i>Cobrar
          </button>
        </div>
      </div>
      <div *ngIf="ticket" class="card border-success mt-3 border-0 shadow-sm">
        <div class="card-body text-center">
          <i class="bi bi-check-circle-fill text-success fs-1"></i>
          <h5 class="mt-2">¡Venta #{{ticket}} registrada!</h5>
          <button class="btn btn-outline-secondary btn-sm" (click)="ticket=null;carrito=[];total=0">Nueva venta</button>
        </div>
      </div>
    </div>
  </div>
</div>`
})
export class VentasComponent implements OnInit {
  busqProd=''; variantes:any[]=[]; carrito:any[]=[]; clientes:any[]=[]; clienteId:any=1;
  total=0; saving=false; ticket:any=null;
  constructor(private api:ApiService,private auth:AuthService){}
  ngOnInit(){ this.api.get<any>('/clientes').subscribe(r=>{ if(r.success) this.clientes=r.data; if(this.clientes.length>0) this.clienteId=this.clientes[0].id; }); }
  buscarProductos(){
    if(this.busqProd.length<2){this.variantes=[];return;}
    const sid=this.auth.getUser()?.sucursalId??1;
    this.api.get<any>('/productos',{sucursalId:sid}).subscribe(r=>{
      if(r.success){
        const prods = r.data.filter((p:any)=>p.nombre.toLowerCase().includes(this.busqProd.toLowerCase()));
        this.variantes=[];
        prods.forEach((p:any)=>{
          this.api.get<any>(`/productos/${p.id}/variantes`,{sucursalId:sid}).subscribe(vr=>{
            if(vr.success) this.variantes.push(...vr.data.map((v:any)=>({...v,productoNombre:p.nombre,precio:p.precioVenta,productoId:p.id})));
          });
        });
      }
    });
  }
  agregarCarrito(v:any){
    const ex=this.carrito.find(i=>i.varianteId===v.id);
    if(ex){ex.cantidad++;} else { this.carrito.push({varianteId:v.id,nombre:v.productoNombre,talla:v.talla,color:v.color,precio:v.precio,cantidad:1}); }
    this.calcTotal();
  }
  quitarItem(i:number){this.carrito.splice(i,1);this.calcTotal();}
  calcTotal(){this.total=this.carrito.reduce((s,i)=>s+i.precio*i.cantidad,0);}
  cobrar(){
    this.saving=true;
    const payload={clienteId:this.clienteId,sucursalId:this.auth.getUser()?.sucursalId??1,total:this.total,carrito:this.carrito};
    this.api.post<any>('/ventas',payload).subscribe({
      next:r=>{ this.saving=false; if(r.success){this.ticket=r.data.idVenta;} },
      error:()=>this.saving=false
    });
  }
}