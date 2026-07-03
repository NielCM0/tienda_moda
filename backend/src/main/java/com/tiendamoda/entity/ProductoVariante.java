package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="producto_variantes") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductoVariante {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="producto_id",nullable=false) private Producto producto;
    private String talla; private String color; private String codigoBarrasVariante;
}