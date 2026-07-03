package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="clientes") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Cliente {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String nombre;
    private String documento; private String telefono; private String correo; private String direccion; private Boolean activo = true;
}