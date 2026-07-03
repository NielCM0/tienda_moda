package com.tiendamoda.controller;
import com.tiendamoda.dto.request.*;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.*;
import com.tiendamoda.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
@RestController @RequestMapping("/api/caja")
public class CajaController {
    @Autowired CajaSesionRepository cajaSesionRepo;
    @Autowired GastoRepository gastoRepo;
    @Autowired VentaRepository ventaRepo;
    @Autowired UsuarioRepository usuarioRepo;
    @Autowired SucursalRepository sucRepo;

    @GetMapping("/estado")
    public ResponseEntity<ApiResponse<CajaSesion>> estado(@RequestParam Long sucursalId, Authentication auth){
        Usuario u = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        return ResponseEntity.ok(ApiResponse.ok("OK",
            cajaSesionRepo.findByUsuarioIdAndSucursalIdAndEstado(u.getId(), sucursalId, "abierta").orElse(null)));
    }

    @PostMapping("/abrir")
    public ResponseEntity<ApiResponse<CajaSesion>> abrir(@RequestBody AbrirCajaRequest req, @RequestParam Long sucursalId, Authentication auth){
        Usuario u = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        Sucursal suc = sucRepo.findById(sucursalId).orElseThrow();
        cajaSesionRepo.findByUsuarioIdAndSucursalIdAndEstado(u.getId(), sucursalId, "abierta")
            .ifPresent(c->{ throw new RuntimeException("Ya tienes una caja abierta"); });
        CajaSesion cs = CajaSesion.builder().usuario(u).sucursal(suc)
            .montoApertura(req.getMontoApertura()).fechaApertura(LocalDateTime.now()).estado("abierta").build();
        return ResponseEntity.ok(ApiResponse.ok("Caja abierta", cajaSesionRepo.save(cs)));
    }

    @PostMapping("/cerrar/{id}")
    public ResponseEntity<ApiResponse<CajaSesion>> cerrar(@PathVariable Long id, @RequestBody CerrarCajaRequest req){
        CajaSesion cs = cajaSesionRepo.findById(id).orElseThrow(()->new RuntimeException("Sesión no encontrada"));
        Double totalVentas = ventaRepo.sumVentasHoy(cs.getSucursal().getId());
        Double totalGastos = gastoRepo.sumBySesion(id);
        double teorico = (cs.getMontoApertura() + totalVentas) - totalGastos;
        double diferencia = req.getMontoFisico() - teorico;
        cs.setMontoCierre(req.getMontoFisico()); cs.setTotalVentasSistema(totalVentas);
        cs.setDiferencia(diferencia); cs.setFechaCierre(LocalDateTime.now()); cs.setEstado("cerrada");
        return ResponseEntity.ok(ApiResponse.ok("Caja cerrada", cajaSesionRepo.save(cs)));
    }

    @GetMapping("/{id}/gastos")
    public ResponseEntity<ApiResponse<List<Gasto>>> gastos(@PathVariable Long id){
        return ResponseEntity.ok(ApiResponse.ok("OK", gastoRepo.findByCajaSesionId(id)));
    }

    @PostMapping("/{id}/gastos")
    public ResponseEntity<ApiResponse<Gasto>> registrarGasto(@PathVariable Long id, @RequestBody GastoRequest req, Authentication auth){
        Usuario u = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        CajaSesion cs = cajaSesionRepo.findById(id).orElseThrow(()->new RuntimeException("Sesión no encontrada"));
        Gasto g = Gasto.builder().cajaSesion(cs).descripcion(req.getDescripcion())
            .monto(req.getMonto()).fecha(LocalDateTime.now()).usuario(u).sucursal(cs.getSucursal()).build();
        return ResponseEntity.ok(ApiResponse.ok("Gasto registrado", gastoRepo.save(g)));
    }
}