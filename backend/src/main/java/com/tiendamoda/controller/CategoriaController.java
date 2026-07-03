package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.Categoria;
import com.tiendamoda.repository.CategoriaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/categorias")
public class CategoriaController {
    @Autowired CategoriaRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<Categoria>>> listar(){ return ResponseEntity.ok(ApiResponse.ok("OK",repo.findAll())); }
    @GetMapping("/activas") public ResponseEntity<ApiResponse<List<Categoria>>> activas(){ return ResponseEntity.ok(ApiResponse.ok("OK",repo.findByActivoTrue())); }
    @PostMapping public ResponseEntity<ApiResponse<Categoria>> crear(@RequestBody Categoria c){ c.setActivo(true); return ResponseEntity.ok(ApiResponse.ok("Creada",repo.save(c))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<Categoria>> actualizar(@PathVariable Long id, @RequestBody Categoria body){
        Categoria c=repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        c.setNombre(body.getNombre()); c.setDescripcion(body.getDescripcion());
        return ResponseEntity.ok(ApiResponse.ok("Actualizada",repo.save(c)));
    }
    @PatchMapping("/{id}/estado") public ResponseEntity<ApiResponse<Void>> estado(@PathVariable Long id, @RequestParam Boolean activo){
        Categoria c=repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        c.setActivo(activo); repo.save(c); return ResponseEntity.ok(ApiResponse.ok("OK",null));
    }
}