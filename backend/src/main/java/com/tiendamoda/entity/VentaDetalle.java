package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="venta_detalles") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class VentaDetalle {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="venta_id") private Venta venta;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="variante_id") private ProductoVariante variante;
    private Integer cantidad; private Double precioUnitario; private Double subtotal;
}