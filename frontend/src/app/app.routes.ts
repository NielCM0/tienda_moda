import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m=>m.LoginComponent) },
  {
    path: '', loadComponent: () => import('./shared/components/layout.component').then(m=>m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m=>m.DashboardComponent) },
      { path: 'productos', loadComponent: () => import('./features/productos/productos.component').then(m=>m.ProductosComponent) },
      { path: 'ventas', loadComponent: () => import('./features/ventas/ventas.component').then(m=>m.VentasComponent) },
      { path: 'historial', loadComponent: () => import('./features/ventas/historial.component').then(m=>m.HistorialComponent) },
      { path: 'clientes', loadComponent: () => import('./features/clientes/clientes.component').then(m=>m.ClientesComponent) },
      { path: 'proveedores', loadComponent: () => import('./features/proveedores/proveedores.component').then(m=>m.ProveedoresComponent) },
      { path: 'compras', loadComponent: () => import('./features/compras/compras.component').then(m=>m.ComprasComponent) },
      { path: 'caja', loadComponent: () => import('./features/caja/caja.component').then(m=>m.CajaComponent) },
      { path: 'categorias', loadComponent: () => import('./features/categorias/categorias.component').then(m=>m.CategoriasComponent) },
      { path: 'usuarios', loadComponent: () => import('./features/usuarios/usuarios.component').then(m=>m.UsuariosComponent) },
      { path: 'empresa', loadComponent: () => import('./features/empresa/empresa.component').then(m=>m.EmpresaComponent) },
      { path: 'sucursales', loadComponent: () => import('./features/sucursales/sucursales.component').then(m=>m.SucursalesComponent) },
      { path: 'reportes', loadComponent: () => import('./features/reportes/reportes.component').then(m=>m.ReportesComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
];