package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;import java.util.List;
@Entity @Table(name="compras") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Compra {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="proveedor_id") private Proveedor proveedor;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_id") private Usuario usuario;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
    private String numeroComprobante; private LocalDateTime fecha; private Double total;
    @OneToMany(mappedBy="compra",cascade=CascadeType.ALL) private List<CompraDetalle> detalles;
}