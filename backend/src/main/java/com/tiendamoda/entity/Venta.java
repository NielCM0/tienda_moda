package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;import java.util.List;
@Entity @Table(name="ventas") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Venta {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_id") private Usuario usuario;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="cliente_id") private Cliente cliente;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
    private Double total; private LocalDateTime fecha; private String estado;
    private String motivoAnulacion; private LocalDateTime fechaAnulacion;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_anulacion_id") private Usuario usuarioAnulacion;
    @OneToMany(mappedBy="venta",cascade=CascadeType.ALL,fetch=FetchType.LAZY)
    private List<VentaDetalle> detalles;
}