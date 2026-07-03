package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="usuarios") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Usuario {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String nombre;
    @Column(unique=true,nullable=false) private String email;
    @Column(nullable=false) private String password;
    @Column(nullable=false) private String rol;
    private Boolean activo = true;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="sucursal_id") private Sucursal sucursal;
}