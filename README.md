# 🛍️ Tienda Moda — Sistema Full Stack
**Spring Boot 3 + JWT + Angular 17**

---

## 📁 Estructura del Proyecto

```
tienda_moda_fullstack/
├── backend/          ← Spring Boot 3 + Spring Security + JWT + JPA
│   ├── src/main/java/com/tiendamoda/
│   │   ├── entity/          ← Entidades JPA (tablas)
│   │   ├── repository/      ← Repositorios Spring Data
│   │   ├── controller/      ← API REST Controllers
│   │   ├── security/        ← JWT (JwtUtils, JwtFilter, UserDetails)
│   │   ├── config/          ← SecurityConfig, CORS
│   │   ├── dto/             ← Request/Response DTOs
│   │   └── exception/       ← Manejo global de errores
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── database.sql          ← Script SQL completo
│   └── pom.xml
│
└── frontend/         ← Angular 17 Standalone Components
    └── src/app/
        ├── core/
        │   ├── services/    ← AuthService, ApiService
        │   ├── interceptors/← JwtInterceptor (agrega token automático)
        │   └── guards/      ← AuthGuard
        ├── shared/
        │   ├── models/      ← Interfaces TypeScript
        │   └── components/  ← LayoutComponent (sidebar + router-outlet)
        └── features/
            ├── auth/        ← LoginComponent
            ├── dashboard/   ← KPIs + alertas de stock
            ├── productos/   ← CRUD + variantes (talla/color)
            ├── ventas/      ← TPV (Punto de Venta) + Historial
            ├── clientes/    ← CRUD clientes
            ├── proveedores/ ← CRUD proveedores
            ├── compras/     ← Registro de compras + inventario
            ├── caja/        ← Apertura/Cierre + Gastos
            ├── categorias/  ← CRUD categorías
            ├── usuarios/    ← CRUD usuarios (solo ADMIN)
            ├── empresa/     ← Configuración empresa
            ├── sucursales/  ← CRUD sucursales
            └── reportes/    ← Kardex de movimientos
```

---

## 🚀 Configuración Paso a Paso

### 1️⃣ Base de Datos MySQL

```sql
-- Ejecuta el script en tu MySQL:
mysql -u root -p < backend/database.sql
```

Esto crea:
- Base de datos `tienda_moda`
- Todas las tablas
- Datos iniciales (empresa, sucursal, categorías, cliente genérico)
- **2 usuarios de prueba:**

| Email | Contraseña | Rol |
|-------|-----------|-----|
| admin@tiendamoda.com | admin123 | admin |
| vendedor@tiendamoda.com | vendedor123 | vendedor |

---

### 2️⃣ Backend — Spring Boot

**Requisitos:** Java 17+, Maven 3.8+

```bash
cd backend

# Editar credenciales de BD si es necesario:
# src/main/resources/application.properties
# spring.datasource.username=root
# spring.datasource.password=root

# Ejecutar:
mvn spring-boot:run
```

✅ El backend corre en: `http://localhost:8080`

---

### 3️⃣ Frontend — Angular 17

**Requisitos:** Node.js 18+, npm 9+

```bash
cd frontend

# Instalar dependencias:
npm install

# Ejecutar:
npm start
```

✅ El frontend corre en: `http://localhost:4200`

---

## 🔐 Seguridad JWT

### Flujo de autenticación:
```
1. POST /api/auth/login  →  { email, password }
2. Servidor valida y retorna JWT token
3. Angular guarda token en localStorage
4. JwtInterceptor agrega: Authorization: Bearer <token> en cada request
5. Spring Security valida el token en cada endpoint protegido
```

### Roles:
- **ADMIN**: Acceso total (usuarios, empresa, sucursales)
- **VENDEDOR**: Acceso a ventas, productos, clientes, caja

---

## 📡 Endpoints API

### Auth
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/auth/login | Login, retorna JWT |

### Productos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/productos?sucursalId= | Listar con stock |
| GET | /api/productos/{id}/variantes?sucursalId= | Variantes del producto |
| POST | /api/productos | Crear producto + variantes |
| PUT | /api/productos/{id} | Actualizar producto |
| PATCH | /api/productos/{id}/estado?activo= | Cambiar estado |

### Ventas
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/ventas?sucursalId= | Historial de ventas |
| GET | /api/ventas/{id} | Ticket con detalles |
| POST | /api/ventas | Registrar venta (descuenta stock + kardex) |
| PATCH | /api/ventas/{id}/anular | Anular venta (devuelve stock + kardex) |

### Compras
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/compras | Listar compras |
| POST | /api/compras | Registrar compra (suma stock + kardex) |

### Caja
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/caja/estado?sucursalId= | Estado actual de caja |
| POST | /api/caja/abrir?sucursalId= | Abrir sesión de caja |
| POST | /api/caja/cerrar/{id} | Cerrar caja (arqueo) |
| GET | /api/caja/{id}/gastos | Gastos de la sesión |
| POST | /api/caja/{id}/gastos | Registrar gasto |

### Clientes, Categorías, Proveedores, Sucursales, Usuarios
> CRUD estándar en `/api/clientes`, `/api/categorias`, `/api/proveedores`, `/api/sucursales`, `/api/usuarios`

### Reportes
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/reportes/dashboard?sucursalId= | KPIs del dashboard |
| GET | /api/reportes/bajo-stock?sucursalId= | Alertas de stock |
| GET | /api/reportes/kardex/{productoId}?sucursalId= | Movimientos kardex |

---

## 🗃️ Modelos de Base de Datos

```
sucursales ──< usuarios
sucursales ──< inventario_sucursales >── producto_variantes >── productos >── categorias
sucursales ──< ventas >── venta_detalles >── producto_variantes
sucursales ──< compras >── compra_detalles >── producto_variantes
sucursales ──< caja_sesiones ──< gastos
sucursales ──< kardex >── producto_variantes
clientes ──< ventas
proveedores ──< compras
```

---

## 🛠️ Tecnologías

### Backend
- Spring Boot 3.2.5
- Spring Security 6
- JWT (jjwt 0.11.5)
- Spring Data JPA + Hibernate
- MySQL Connector
- Lombok
- Bean Validation

### Frontend
- Angular 17 (Standalone Components)
- Bootstrap 5.3 + Bootstrap Icons
- RxJS
- Angular Router (Lazy Loading)
- HttpClient + Interceptors

---

## 📌 Notas Importantes

1. **Cambiar el JWT secret** en `application.properties` antes de producción.
2. El `ddl-auto=update` crea/actualiza las tablas automáticamente al iniciar el backend.
3. El usuario `admin@tiendamoda.com` tiene `sucursal_id=1`; asegúrate de que exista en la BD.
4. Para producción, cambiar `app.cors.allowed-origins` con el dominio real del frontend.
5. Las contraseñas están hasheadas con **BCrypt** (Spring Security).
