package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.Cliente;
import com.tiendamoda.repository.ClienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/clientes")
public class ClienteController {
    @Autowired ClienteRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<Cliente>>> listar(@RequestParam(required=false) String q){
        List<Cliente> lista = (q!=null&&!q.isBlank()) ? repo.findByNombreContainingIgnoreCaseOrDocumentoContaining(q,q) : repo.findAll();
        return ResponseEntity.ok(ApiResponse.ok("OK",lista));
    }
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<Cliente>> get(@PathVariable Long id){
        return ResponseEntity.ok(ApiResponse.ok("OK",repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"))));
    }
    @PostMapping public ResponseEntity<ApiResponse<Cliente>> crear(@RequestBody Cliente c){ c.setActivo(true); return ResponseEntity.ok(ApiResponse.ok("Creado",repo.save(c))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<Cliente>> actualizar(@PathVariable Long id, @RequestBody Cliente body){
        Cliente c=repo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        c.setNombre(body.getNombre()); c.setDocumento(body.getDocumento());
        c.setTelefono(body.getTelefono()); c.setCorreo(body.getCorreo()); c.setDireccion(body.getDireccion());
        return ResponseEntity.ok(ApiResponse.ok("Actualizado",repo.save(c)));
    }
}