package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="compra_detalles") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class CompraDetalle {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="compra_id") private Compra compra;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="variante_id") private ProductoVariante variante;
    private Integer cantidad; private Double precioCompra; private Double subtotal;
}