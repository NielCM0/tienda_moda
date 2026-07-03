package com.tiendamoda.dto.response;
import lombok.*;
@Data @AllArgsConstructor @Builder
public class JwtResponse {
    private String token; private String nombre; private String email; private String rol;
    private Long sucursalId; private String sucursalNombre;
}