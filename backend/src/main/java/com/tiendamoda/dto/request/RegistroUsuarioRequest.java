package com.tiendamoda.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
@Data public class RegistroUsuarioRequest {
    @NotBlank private String nombre;
    @NotBlank @Email private String email;
    @NotBlank @Size(min=6) private String password;
    @NotBlank private String rol;
    private Long sucursalId;
}