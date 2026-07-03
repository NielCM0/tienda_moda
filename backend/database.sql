-- ============================================================
-- TIENDA MODA - Base de Datos MySQL
-- Compatible con Spring Boot JPA (ddl-auto=update)
-- ============================================================

CREATE DATABASE IF NOT EXISTS tienda_moda CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tienda_moda;

-- Sucursales
CREATE TABLE IF NOT EXISTS sucursales (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  direccion VARCHAR(200),
  telefono VARCHAR(20),
  activo TINYINT(1) DEFAULT 1
);

-- Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT 'vendedor',
  activo TINYINT(1) DEFAULT 1,
  sucursal_id BIGINT,
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- Empresa
CREATE TABLE IF NOT EXISTS empresa (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  ruc VARCHAR(20),
  direccion VARCHAR(200),
  telefono VARCHAR(20),
  email VARCHAR(100),
  mensaje_ticket TEXT,
  moneda VARCHAR(5) DEFAULT 'S/',
  logo VARCHAR(255)
);

-- Categorias
CREATE TABLE IF NOT EXISTS categorias (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  activo TINYINT(1) DEFAULT 1
);

-- Productos
CREATE TABLE IF NOT EXISTS productos (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  codigo_barras_base VARCHAR(50),
  categoria_id BIGINT,
  precio_compra DOUBLE DEFAULT 0,
  precio_venta DOUBLE NOT NULL,
  descripcion TEXT,
  activo TINYINT(1) DEFAULT 1,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Variantes de Producto (talla + color)
CREATE TABLE IF NOT EXISTS producto_variantes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  producto_id BIGINT NOT NULL,
  talla VARCHAR(10),
  color VARCHAR(50),
  codigo_barras_variante VARCHAR(50),
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- Inventario por sucursal
CREATE TABLE IF NOT EXISTS inventario_sucursales (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  sucursal_id BIGINT,
  variante_id BIGINT,
  stock_actual INT DEFAULT 0,
  stock_minimo INT DEFAULT 5,
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id),
  FOREIGN KEY (variante_id) REFERENCES producto_variantes(id)
);

-- Clientes
CREATE TABLE IF NOT EXISTS clientes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  documento VARCHAR(20),
  telefono VARCHAR(20),
  correo VARCHAR(100),
  direccion VARCHAR(200),
  activo TINYINT(1) DEFAULT 1
);

-- Proveedores
CREATE TABLE IF NOT EXISTS proveedores (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  ruc VARCHAR(15),
  razon_social VARCHAR(150) NOT NULL,
  telefono VARCHAR(20),
  correo VARCHAR(100),
  direccion VARCHAR(200)
);

-- Ventas
CREATE TABLE IF NOT EXISTS ventas (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  usuario_id BIGINT,
  cliente_id BIGINT,
  sucursal_id BIGINT,
  total DOUBLE,
  fecha DATETIME,
  estado VARCHAR(20) DEFAULT 'completada',
  motivo_anulacion TEXT,
  fecha_anulacion DATETIME,
  usuario_anulacion_id BIGINT,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id),
  FOREIGN KEY (usuario_anulacion_id) REFERENCES usuarios(id)
);

-- Detalle de ventas
CREATE TABLE IF NOT EXISTS venta_detalles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  venta_id BIGINT,
  variante_id BIGINT,
  cantidad INT,
  precio_unitario DOUBLE,
  subtotal DOUBLE,
  FOREIGN KEY (venta_id) REFERENCES ventas(id),
  FOREIGN KEY (variante_id) REFERENCES producto_variantes(id)
);

-- Compras
CREATE TABLE IF NOT EXISTS compras (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  proveedor_id BIGINT,
  usuario_id BIGINT,
  sucursal_id BIGINT,
  numero_comprobante VARCHAR(50),
  fecha DATETIME,
  total DOUBLE,
  FOREIGN KEY (proveedor_id) REFERENCES proveedores(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- Detalle de compras
CREATE TABLE IF NOT EXISTS compra_detalles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  compra_id BIGINT,
  variante_id BIGINT,
  cantidad INT,
  precio_compra DOUBLE,
  subtotal DOUBLE,
  FOREIGN KEY (compra_id) REFERENCES compras(id),
  FOREIGN KEY (variante_id) REFERENCES producto_variantes(id)
);

-- Caja sesiones
CREATE TABLE IF NOT EXISTS caja_sesiones (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  usuario_id BIGINT,
  sucursal_id BIGINT,
  monto_apertura DOUBLE,
  monto_cierre DOUBLE,
  total_ventas_sistema DOUBLE,
  diferencia DOUBLE,
  fecha_apertura DATETIME,
  fecha_cierre DATETIME,
  estado VARCHAR(20) DEFAULT 'abierta',
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- Gastos
CREATE TABLE IF NOT EXISTS gastos (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  caja_sesion_id BIGINT,
  descripcion VARCHAR(200),
  monto DOUBLE,
  fecha DATETIME,
  usuario_id BIGINT,
  sucursal_id BIGINT,
  FOREIGN KEY (caja_sesion_id) REFERENCES caja_sesiones(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- Kardex
CREATE TABLE IF NOT EXISTS kardex (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  variante_id BIGINT,
  tipo VARCHAR(10),
  cantidad INT,
  descripcion TEXT,
  usuario_id BIGINT,
  fecha DATETIME,
  sucursal_id BIGINT,
  FOREIGN KEY (variante_id) REFERENCES producto_variantes(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- ============================================================
-- DATOS INICIALES
-- ============================================================
INSERT INTO sucursales (nombre, direccion, telefono, activo) VALUES ('Sucursal Principal','Av. Principal 123','999000001',1);
INSERT INTO empresa (id,nombre,ruc,direccion,telefono,email,mensaje_ticket,moneda) VALUES (1,'Tienda Moda','20123456789','Av. Principal 123','999000001','tiendamoda@email.com','¡Gracias por su compra!','S/');
INSERT INTO categorias (nombre,descripcion,activo) VALUES ('Ropa de Mujer','Prendas femeninas',1),('Ropa de Hombre','Prendas masculinas',1),('Accesorios','Bolsos, cinturones, etc.',1);
INSERT INTO clientes (nombre,documento,telefono,activo) VALUES ('Cliente General','00000000','000000000',1);

-- Usuario admin: admin@tiendamoda.com / admin123
INSERT INTO usuarios (nombre,email,password,rol,activo,sucursal_id)
VALUES ('Administrador','admin@tiendamoda.com','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lBr2','admin',1,1);
-- Usuario vendedor: vendedor@tiendamoda.com / vendedor123
INSERT INTO usuarios (nombre,email,password,rol,activo,sucursal_id)
VALUES ('Vendedor Demo','vendedor@tiendamoda.com','$2a$10$GkqmCGl6KN0YE1.i/jWrFuiP9TcBJ9f4R6s.X9E6Y1YHH2nCH/Yqe','vendedor',1,1);
