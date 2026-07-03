package com.tiendamoda.controller;
import com.tiendamoda.dto.request.RegistroUsuarioRequest;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.*;
import com.tiendamoda.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/usuarios") @PreAuthorize("hasRole('ADMIN')")
public class UsuarioController {
    @Autowired UsuarioRepository repo;
    @Autowired SucursalRepository sucursalRepo;
    @Autowired PasswordEncoder encoder;
    @GetMapping public ResponseEntity<ApiResponse<List<Usuario>>> listar(){
        return ResponseEntity.ok(ApiResponse.ok("OK", repo.findAll()));
    }
    @PostMapping public ResponseEntity<ApiResponse<Usuario>> registrar(@RequestBody RegistroUsuarioRequest req){
        if(repo.existsByEmail(req.getEmail())) throw new RuntimeException("Email ya registrado");
        Sucursal suc = req.getSucursalId()!=null ? sucursalRepo.findById(req.getSucursalId()).orElse(null) : null;
        Usuario u = Usuario.builder().nombre(req.getNombre()).email(req.getEmail())
            .password(encoder.encode(req.getPassword())).rol(req.getRol()).activo(true).sucursal(suc).build();
        return ResponseEntity.ok(ApiResponse.ok("Usuario registrado", repo.save(u)));
    }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<Usuario>> actualizar(@PathVariable Long id, @RequestBody RegistroUsuarioRequest req){
        Usuario u = repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        u.setNombre(req.getNombre()); u.setEmail(req.getEmail()); u.setRol(req.getRol());
        if(req.getPassword()!=null&&!req.getPassword().isBlank()) u.setPassword(encoder.encode(req.getPassword()));
        if(req.getSucursalId()!=null) u.setSucursal(sucursalRepo.findById(req.getSucursalId()).orElse(null));
        return ResponseEntity.ok(ApiResponse.ok("Actualizado", repo.save(u)));
    }
    @PatchMapping("/{id}/estado") public ResponseEntity<ApiResponse<Void>> cambiarEstado(@PathVariable Long id, @RequestParam Boolean activo){
        Usuario u = repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        u.setActivo(activo); repo.save(u);
        return ResponseEntity.ok(ApiResponse.ok("Estado actualizado", null));
    }
}