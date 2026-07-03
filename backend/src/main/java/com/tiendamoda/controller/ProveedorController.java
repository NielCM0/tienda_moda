package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.Proveedor;
import com.tiendamoda.repository.ProveedorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/proveedores")
public class ProveedorController {
    @Autowired ProveedorRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<Proveedor>>> listar(){ return ResponseEntity.ok(ApiResponse.ok("OK",repo.findAll())); }
    @PostMapping public ResponseEntity<ApiResponse<Proveedor>> crear(@RequestBody Proveedor p){ return ResponseEntity.ok(ApiResponse.ok("Creado",repo.save(p))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<Proveedor>> actualizar(@PathVariable Long id, @RequestBody Proveedor body){
        Proveedor p=repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        p.setRuc(body.getRuc()); p.setRazonSocial(body.getRazonSocial());
        p.setTelefono(body.getTelefono()); p.setCorreo(body.getCorreo()); p.setDireccion(body.getDireccion());
        return ResponseEntity.ok(ApiResponse.ok("Actualizado",repo.save(p)));
    }
}