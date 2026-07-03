package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="empresa") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Empresa {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private String nombre; private String ruc; private String direccion; private String telefono;
    private String email; private String mensajeTicket; private String moneda; private String logo;
}