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
import java.util.*;
@RestController @RequestMapping("/api/ventas")
public class VentaController {
    @Autowired VentaRepository ventaRepo;
    @Autowired VentaDetalleRepository detalleRepo;
    @Autowired InventarioSucursalRepository invRepo;
    @Autowired ClienteRepository clienteRepo;
    @Autowired SucursalRepository sucRepo;
    @Autowired UsuarioRepository usuarioRepo;
    @Autowired KardexRepository kardexRepo;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Venta>>> historial(@RequestParam Long sucursalId){
        return ResponseEntity.ok(ApiResponse.ok("OK", ventaRepo.findBySucursalId(sucursalId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Map<String,Object>>> ticket(@PathVariable Long id){
        Venta v = ventaRepo.findById(id).orElseThrow(()->new RuntimeException("No encontrada"));
        List<VentaDetalle> detalles = detalleRepo.findByVentaId(id);
        Map<String,Object> res = new LinkedHashMap<>();
        res.put("venta", v); res.put("detalles", detalles);
        return ResponseEntity.ok(ApiResponse.ok("OK", res));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Map<String,Object>>> registrar(@RequestBody VentaRequest req, Authentication auth){
        Usuario usuario = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        Cliente cliente = clienteRepo.findById(req.getClienteId()).orElseThrow(()->new RuntimeException("Cliente no encontrado"));
        Sucursal sucursal = sucRepo.findById(req.getSucursalId()).orElseThrow(()->new RuntimeException("Sucursal no encontrada"));

        Venta v = Venta.builder().usuario(usuario).cliente(cliente).sucursal(sucursal)
            .total(req.getTotal()).fecha(LocalDateTime.now()).estado("completada").build();
        v = ventaRepo.save(v);

        for(VentaRequest.ItemVenta item : req.getCarrito()){
            ProductoVariante variante = invRepo.findByVarianteIdAndSucursalId(item.getVarianteId(), req.getSucursalId())
                .map(InventarioSucursal::getVariante).orElseThrow(()->new RuntimeException("Variante no encontrada"));
            InventarioSucursal inv = invRepo.findByVarianteIdAndSucursalId(item.getVarianteId(), req.getSucursalId())
                .orElseThrow(()->new RuntimeException("Stock no encontrado"));
            if(inv.getStockActual() < item.getCantidad()) throw new RuntimeException("Stock insuficiente para: "+item.getNombre());
            inv.setStockActual(inv.getStockActual() - item.getCantidad());
            invRepo.save(inv);
            detalleRepo.save(VentaDetalle.builder().venta(v).variante(variante)
                .cantidad(item.getCantidad()).precioUnitario(item.getPrecio())
                .subtotal(item.getPrecio()*item.getCantidad()).build());
            kardexRepo.save(Kardex.builder().variante(variante).tipo("salida").cantidad(item.getCantidad())
                .descripcion("Venta Ticket #"+String.format("%06d", v.getId())).usuario(usuario)
                .fecha(LocalDateTime.now()).sucursal(sucursal).build());
        }
        Map<String,Object> res = Map.of("idVenta", v.getId());
        return ResponseEntity.ok(ApiResponse.ok("Venta registrada", res));
    }

    @PatchMapping("/{id}/anular")
    public ResponseEntity<ApiResponse<Void>> anular(@PathVariable Long id, @RequestBody AnularVentaRequest req, Authentication auth){
        Usuario admin = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        Venta v = ventaRepo.findById(id).orElseThrow(()->new RuntimeException("No encontrada"));
        if("anulada".equals(v.getEstado())) throw new RuntimeException("La venta ya está anulada");
        List<VentaDetalle> detalles = detalleRepo.findByVentaId(id);
        for(VentaDetalle d : detalles){
            InventarioSucursal inv = invRepo.findByVarianteIdAndSucursalId(d.getVariante().getId(), v.getSucursal().getId())
                .orElseThrow(()->new RuntimeException("Inventario no encontrado"));
            inv.setStockActual(inv.getStockActual()+d.getCantidad());
            invRepo.save(inv);
            kardexRepo.save(Kardex.builder().variante(d.getVariante()).tipo("entrada").cantidad(d.getCantidad())
                .descripcion("Anulación Ticket #"+String.format("%06d", id)+" ("+req.getMotivo()+")")
                .usuario(admin).fecha(LocalDateTime.now()).sucursal(v.getSucursal()).build());
        }
        v.setEstado("anulada"); v.setMotivoAnulacion(req.getMotivo());
        v.setFechaAnulacion(LocalDateTime.now()); v.setUsuarioAnulacion(admin);
        ventaRepo.save(v);
        return ResponseEntity.ok(ApiResponse.ok("Venta anulada", null));
    }
}