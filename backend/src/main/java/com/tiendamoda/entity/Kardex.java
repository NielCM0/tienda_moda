package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="kardex") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Kardex {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="variante_id") private ProductoVariante variante;
    private String tipo; private Integer cantidad; private String descripcion;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="usuario_id") private Usuario usuario;
    private LocalDateTime fecha;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
}