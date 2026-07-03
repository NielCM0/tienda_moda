package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="sucursales") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Sucursal {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String nombre;
    private String direccion; private String telefono; private Boolean activo = true;
}