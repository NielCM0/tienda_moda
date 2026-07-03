package com.tiendamoda.controller;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.InventarioSucursal;
import com.tiendamoda.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/reportes")
public class ReporteController {
    @Autowired VentaRepository ventaRepo;
    @Autowired ProductoRepository productoRepo;
    @Autowired InventarioSucursalRepository invRepo;
    @Autowired KardexRepository kardexRepo;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<Map<String,Object>>> dashboard(@RequestParam Long sucursalId){
        Map<String,Object> data = new LinkedHashMap<>();
        Double ventasHoy = ventaRepo.sumVentasHoy(sucursalId);
        Double ventasMes = ventaRepo.sumVentasMes(sucursalId);
        long totalProductos = productoRepo.count();
        long alertas = invRepo.findBajoStock(sucursalId).size();
        data.put("ventasHoy", ventasHoy!=null?ventasHoy:0);
        data.put("ventasMes", ventasMes!=null?ventasMes:0);
        data.put("totalProductos", totalProductos);
        data.put("alertasBajoStock", alertas);
        return ResponseEntity.ok(ApiResponse.ok("OK", data));
    }

    @GetMapping("/bajo-stock")
    public ResponseEntity<ApiResponse<List<InventarioSucursal>>> bajoStock(@RequestParam Long sucursalId){
        return ResponseEntity.ok(ApiResponse.ok("OK", invRepo.findBajoStock(sucursalId)));
    }

    @GetMapping("/kardex/{productoId}")
    public ResponseEntity<ApiResponse<?>> kardex(@PathVariable Long productoId, @RequestParam Long sucursalId){
        return ResponseEntity.ok(ApiResponse.ok("OK", kardexRepo.findByProductoAndSucursal(productoId, sucursalId)));
    }
}