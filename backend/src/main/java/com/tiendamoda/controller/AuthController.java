package com.tiendamoda.controller;
import com.tiendamoda.dto.request.*;
import com.tiendamoda.dto.response.*;
import com.tiendamoda.entity.Usuario;
import com.tiendamoda.repository.UsuarioRepository;
import com.tiendamoda.security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    @Autowired UsuarioRepository usuarioRepo;
    @Autowired PasswordEncoder encoder;
    @Autowired JwtUtils jwt;
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<JwtResponse>> login(@Valid @RequestBody LoginRequest req){
        Usuario u = usuarioRepo.findByEmail(req.getEmail())
            .orElseThrow(()->new RuntimeException("Credenciales inválidas"));
        if(!Boolean.TRUE.equals(u.getActivo())) throw new RuntimeException("Usuario inactivo");
        if(!encoder.matches(req.getPassword(), u.getPassword())) throw new RuntimeException("Credenciales inválidas");
        String token = jwt.generateToken(u.getEmail(), u.getRol());
        JwtResponse data = JwtResponse.builder()
            .token(token).nombre(u.getNombre()).email(u.getEmail()).rol(u.getRol())
            .sucursalId(u.getSucursal()!=null?u.getSucursal().getId():null)
            .sucursalNombre(u.getSucursal()!=null?u.getSucursal().getNombre():null)
            .build();
        return ResponseEntity.ok(ApiResponse.ok("Login exitoso", data));
    }
}