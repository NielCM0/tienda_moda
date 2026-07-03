package com.tiendamoda.controller;
import com.tiendamoda.dto.request.CompraRequest;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.*;
import com.tiendamoda.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
@RestController @RequestMapping("/api/compras")
public class CompraController {
    @Autowired CompraRepository compraRepo;
    @Autowired ProveedorRepository provRepo;
    @Autowired SucursalRepository sucRepo;
    @Autowired UsuarioRepository usuarioRepo;
    @Autowired ProductoVarianteRepository varianteRepo;
    @Autowired InventarioSucursalRepository invRepo;
    @Autowired KardexRepository kardexRepo;
    @Autowired ProductoRepository productoRepo;

    @GetMapping public ResponseEntity<ApiResponse<List<Compra>>> listar(){
        return ResponseEntity.ok(ApiResponse.ok("OK", compraRepo.findAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Compra>> registrar(@RequestBody CompraRequest req, Authentication auth){
        Usuario u = usuarioRepo.findByEmail(auth.getName()).orElseThrow();
        Proveedor prov = provRepo.findById(req.getProveedorId()).orElseThrow(()->new RuntimeException("Proveedor no encontrado"));
        Sucursal suc = sucRepo.findById(req.getSucursalId()).orElseThrow(()->new RuntimeException("Sucursal no encontrada"));
        Compra compra = Compra.builder().proveedor(prov).usuario(u).sucursal(suc)
            .numeroComprobante(req.getComprobante()).fecha(LocalDateTime.now()).total(req.getTotal()).build();
        compra = compraRepo.save(compra);
        final Long compraId = compra.getId();
        for(CompraRequest.ItemCompra item : req.getCarrito()){
            ProductoVariante v = varianteRepo.findById(item.getVarianteId()).orElseThrow(()->new RuntimeException("Variante no encontrada"));
            CompraDetalle d = CompraDetalle.builder().compra(compra).variante(v)
                .cantidad(item.getCantidad()).precioCompra(item.getCosto())
                .subtotal(item.getCantidad()*item.getCosto()).build();
            InventarioSucursal inv = invRepo.findByVarianteIdAndSucursalId(v.getId(), req.getSucursalId())
                .orElseThrow(()->new RuntimeException("Inventario no encontrado"));
            inv.setStockActual(inv.getStockActual()+item.getCantidad());
            invRepo.save(inv);
            kardexRepo.save(Kardex.builder().variante(v).tipo("entrada").cantidad(item.getCantidad())
                .descripcion("Ingreso por Compra #"+String.format("%06d",compraId)+" / Factura: "+req.getComprobante())
                .usuario(u).fecha(LocalDateTime.now()).sucursal(suc).build());
            if(item.getCosto()>0){ Producto prod=v.getProducto(); prod.setPrecioCompra(item.getCosto()); productoRepo.save(prod); }
        }
        return ResponseEntity.ok(ApiResponse.ok("Compra registrada", compra));
    }
}