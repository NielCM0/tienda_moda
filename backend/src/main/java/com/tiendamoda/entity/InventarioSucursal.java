package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="inventario_sucursales") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class InventarioSucursal {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="variante_id") private ProductoVariante variante;
    private Integer stockActual = 0; private Integer stockMinimo = 5;
}