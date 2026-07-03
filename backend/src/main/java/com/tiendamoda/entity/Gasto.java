package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="gastos") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Gasto {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="caja_sesion_id") private CajaSesion cajaSesion;
    private String descripcion; private Double monto; private LocalDateTime fecha;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_id") private Usuario usuario;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
}