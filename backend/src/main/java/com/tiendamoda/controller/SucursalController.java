package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.Sucursal;
import com.tiendamoda.repository.SucursalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/sucursales")
public class SucursalController {
    @Autowired SucursalRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<Sucursal>>> listar(){ return ResponseEntity.ok(ApiResponse.ok("OK",repo.findAll())); }
    @PostMapping @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<ApiResponse<Sucursal>> crear(@RequestBody Sucursal s){ s.setActivo(true); return ResponseEntity.ok(ApiResponse.ok("Creada",repo.save(s))); }
    @PutMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<ApiResponse<Sucursal>> actualizar(@PathVariable Long id, @RequestBody Sucursal body){
        Sucursal s=repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        s.setNombre(body.getNombre()); s.setDireccion(body.getDireccion()); s.setTelefono(body.getTelefono()); s.setActivo(body.getActivo());
        return ResponseEntity.ok(ApiResponse.ok("Actualizada",repo.save(s)));
    }
}