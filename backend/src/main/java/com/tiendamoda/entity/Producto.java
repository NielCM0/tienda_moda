package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="productos") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Producto {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String nombre;
    private String codigoBarrasBase;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="categoria_id") private Categoria categoria;
    private Double precioCompra = 0.0;
    @Column(nullable=false) private Double precioVenta;
    private String descripcion; private Boolean activo = true;
}