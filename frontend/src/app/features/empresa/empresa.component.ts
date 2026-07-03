import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
@Component({
  selector:'app-empresa',standalone:true,imports:[CommonModule,FormsModule],
  template:`
<div>
  <h2 class="page-title mb-4">Configuración de Empresa</h2>
  <div class="card border-0 shadow-sm" style="max-width:600px">
    <div class="card-body">
      <div class="mb-3"><label class="form-label">Nombre de la empresa</label><input [(ngModel)]="form.nombre" class="form-control"></div>
      <div class="mb-3"><label class="form-label">RUC</label><input [(ngModel)]="form.ruc" class="form-control"></div>
      <div class="mb-3"><label class="form-label">Dirección</label><input [(ngModel)]="form.direccion" class="form-control"></div>
      <div class="mb-3"><label class="form-label">Teléfono</label><input [(ngModel)]="form.telefono" class="form-control"></div>
      <div class="mb-3"><label class="form-label">Email</label><input [(ngModel)]="form.email" class="form-control"></div>
      <div class="mb-3"><label class="form-label">Moneda</label><input [(ngModel)]="form.moneda" class="form-control" placeholder="S/"></div>
      <div class="mb-3"><label class="form-label">Mensaje Ticket</label><textarea [(ngModel)]="form.mensajeTicket" class="form-control" rows="2"></textarea></div>
      <button (click)="guardar()" class="btn btn-primary"><i class="bi bi-save me-1"></i>Guardar</button>
      <div *ngIf="saved" class="alert alert-success mt-3 py-2">¡Datos actualizados correctamente!</div>
    </div>
  </div>
</div>`
})
export class EmpresaComponent implements OnInit {
  form:any={nombre:'',ruc:'',direccion:'',telefono:'',email:'',moneda:'S/',mensajeTicket:''};saved=false;
  constructor(private api:ApiService){}
  ngOnInit(){this.api.get<any>('/empresa').subscribe(r=>{if(r.success&&r.data)this.form={...r.data};});}
  guardar(){this.api.put<any>('/empresa',this.form).subscribe(r=>{if(r.success){this.saved=true;setTimeout(()=>this.saved=false,2500);}});}
}