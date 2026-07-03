package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="caja_sesiones") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class CajaSesion {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_id") private Usuario usuario;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
    private Double montoApertura; private Double montoCierre;
    private Double totalVentasSistema; private Double diferencia;
    private LocalDateTime fechaApertura; private LocalDateTime fechaCierre;
    private String estado;
}