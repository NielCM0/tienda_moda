package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="proveedores") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Proveedor {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private String ruc;
    @Column(nullable=false) private String razonSocial;
    private String telefono; private String correo; private String direccion;
}