export interface Cliente { id?: number; nombre: string; documento?: string; telefono?: string; correo?: string; direccion?: string; }
export interface ItemCarrito { varianteId: number; nombre: string; talla: string; color: string; cantidad: number; precio: number; }
export interface Venta { id?: number; clienteId: number; sucursalId: number; total: number; carrito: ItemCarrito[]; }