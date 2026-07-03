package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.Empresa;
import com.tiendamoda.repository.EmpresaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/empresa")
public class EmpresaController {
    @Autowired EmpresaRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<Empresa>> get(){
        return ResponseEntity.ok(ApiResponse.ok("OK",repo.findById(1L).orElse(new Empresa())));
    }
    @PutMapping public ResponseEntity<ApiResponse<Empresa>> actualizar(@RequestBody Empresa body){
        Empresa e=repo.findById(1L).orElse(Empresa.builder().id(1L).build());
        e.setNombre(body.getNombre()); e.setRuc(body.getRuc()); e.setDireccion(body.getDireccion());
        e.setTelefono(body.getTelefono()); e.setEmail(body.getEmail());
        e.setMensajeTicket(body.getMensajeTicket()); e.setMoneda(body.getMoneda());
        if(body.getLogo()!=null&&!body.getLogo().isBlank()) e.setLogo(body.getLogo());
        return ResponseEntity.ok(ApiResponse.ok("Actualizada",repo.save(e)));
    }
}