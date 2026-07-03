import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
<div>
  <h2 class="page-title">Dashboard</h2>
  <p class="text-muted mb-4">Resumen del día — {{today | date:'EEEE d MMMM yyyy':'':'es'}}</p>
  <div class="row g-4 mb-4">
    <div class="col-sm-6 col-xl-3" *ngFor="let kpi of kpis">
      <div class="kpi-card" [style.border-left-color]="kpi.color">
        <i class="bi" [class]="kpi.icon" [style.color]="kpi.color" style="font-size:2rem"></i>
        <div><h5 class="text-muted small mb-0">{{kpi.label}}</h5><h2 class="fw-bold mb-0">{{kpi.value}}</h2></div>
      </div>
    </div>
  </div>
  <div class="card border-0 shadow-sm">
    <div class="card-header bg-white fw-semibold">⚠ Productos con Bajo Stock</div>
    <div class="card-body p-0">
      <table class="table mb-0">
        <thead><tr><th>Variante</th><th>Stock Actual</th><th>Stock Mínimo</th></tr></thead>
        <tbody>
          <tr *ngFor="let a of alertas"><td>{{a.variante?.codigoBarrasVariante}}</td><td class="text-danger fw-bold">{{a.stockActual}}</td><td>{{a.stockMinimo}}</td></tr>
          <tr *ngIf="alertas.length===0"><td colspan="3" class="text-center text-success py-3"><i class="bi bi-check-circle me-1"></i>Todo el stock está en niveles normales</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`
})
export class DashboardComponent implements OnInit {
  today = new Date(); kpis: any[] = []; alertas: any[] = [];
  constructor(private api: ApiService, private auth: AuthService) {}
  ngOnInit() {
    const sid = this.auth.getUser()?.sucursalId ?? 1;
    this.api.get<any>('/reportes/dashboard', {sucursalId: sid}).subscribe(r=>{
      if(r.success){ const d=r.data;
        this.kpis=[
          {label:'Ventas Hoy',value:'S/ '+d.ventasHoy?.toFixed(2),icon:'bi-currency-dollar',color:'#c9847a'},
          {label:'Ventas del Mes',value:'S/ '+d.ventasMes?.toFixed(2),icon:'bi-graph-up-arrow',color:'#6bab8e'},
          {label:'Productos Activos',value:d.totalProductos,icon:'bi-box-seam',color:'#0d1b3e'},
          {label:'Alertas Stock',value:d.alertasBajoStock,icon:'bi-exclamation-triangle',color:'#ffc107'},
        ];
      }
    });
    this.api.get<any>('/reportes/bajo-stock', {sucursalId: sid}).subscribe(r=>{if(r.success) this.alertas=r.data;});
  }
}