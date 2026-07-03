export interface LoginRequest { email: string; password: string; }
export interface JwtResponse { token: string; nombre: string; email: string; rol: string; sucursalId: number; sucursalNombre: string; }
export interface ApiResponse<T> { success: boolean; message: string; data: T; }