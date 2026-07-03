package com.tiendamoda.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="categorias") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Categoria {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String nombre;
    private String descripcion; private Boolean activo = true;
}