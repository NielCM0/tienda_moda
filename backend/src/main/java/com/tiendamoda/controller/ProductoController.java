package com.tiendamoda.controller;
import com.tiendamoda.dto.request.ProductoRequest;
import com.tiendamoda.dto.response.ApiResponse;
import com.tiendamoda.entity.*;
import com.tiendamoda.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/productos")
public class ProductoController {
    @Autowired ProductoRepository productoRepo;
    @Autowired ProductoVarianteRepository varianteRepo;
    @Autowired InventarioSucursalRepository invRepo;
    @Autowired CategoriaRepository catRepo;
    @Autowired SucursalRepository sucRepo;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Map<String,Object>>>> listar(@RequestParam Long sucursalId){
        List<Producto> productos = productoRepo.findAll();
        List<Map<String,Object>> result = new ArrayList<>();
        for(Producto p : productos){
            Map<String,Object> m = new LinkedHashMap<>();
            m.put("id",p.getId()); m.put("nombre",p.getNombre());
            m.put("precioCompra",p.getPrecioCompra()); m.put("precioVenta",p.getPrecioVenta());
            m.put("categoriaId",p.getCategoria()!=null?p.getCategoria().getId():null);
            m.put("categoriaNombre",p.getCategoria()!=null?p.getCategoria().getNombre():null);
            m.put("activo",p.getActivo());
            Integer stock = invRepo.sumStockByProductoAndSucursal(p.getId(), sucursalId);
            m.put("stockTotal", stock!=null?stock:0);
            result.add(m);
        }
        return ResponseEntity.ok(ApiResponse.ok("OK", result));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Producto>> get(@PathVariable Long id){
        return ResponseEntity.ok(ApiResponse.ok("OK", productoRepo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"))));
    }

    @GetMapping("/{id}/variantes")
    public ResponseEntity<ApiResponse<List<Map<String,Object>>>> variantes(@PathVariable Long id, @RequestParam Long sucursalId){
        List<ProductoVariante> vs = varianteRepo.findByProductoId(id);
        List<Map<String,Object>> result = new ArrayList<>();
        for(ProductoVariante v : vs){
            Map<String,Object> m = new LinkedHashMap<>();
            m.put("id",v.getId()); m.put("talla",v.getTalla()); m.put("color",v.getColor());
            m.put("codigoBarras",v.getCodigoBarrasVariante());
            var inv = invRepo.findByVarianteIdAndSucursalId(v.getId(), sucursalId);
            m.put("stockActual", inv.map(InventarioSucursal::getStockActual).orElse(0));
            result.add(m);
        }
        return ResponseEntity.ok(ApiResponse.ok("OK", result));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Producto>> registrar(@RequestBody ProductoRequest req){
        Categoria cat = catRepo.findById(req.getCategoriaId()).orElseThrow(()->new RuntimeException("Categoría no encontrada"));
        Producto p = Producto.builder().nombre(req.getNombre()).codigoBarrasBase(req.getCodigoBarrasBase())
            .categoria(cat).precioCompra(req.getPrecioCompra()!=null?req.getPrecioCompra():0.0)
            .precioVenta(req.getPrecioVenta()).descripcion(req.getDescripcion()).activo(true).build();
        p = productoRepo.save(p);
        List<Sucursal> sucursales = sucRepo.findByActivoTrue();
        if(req.getVariantes()!=null){
            for(ProductoRequest.VarianteRequest vr : req.getVariantes()){
                String cod = vr.getCodigo()!=null&&!vr.getCodigo().isBlank() ? vr.getCodigo() :
                    p.getId()+"-"+vr.getTalla()+"-"+vr.getColor().substring(0,Math.min(3,vr.getColor().length()));
                ProductoVariante v = varianteRepo.save(ProductoVariante.builder()
                    .producto(p).talla(vr.getTalla()).color(vr.getColor()).codigoBarrasVariante(cod.toUpperCase()).build());
                for(Sucursal s : sucursales){
                    int stock = s.getId().equals(req.getSucursalId()) ? (vr.getStock()!=null?vr.getStock():0) : 0;
                    invRepo.save(InventarioSucursal.builder().sucursal(s).variante(v).stockActual(stock).stockMinimo(5).build());
                }
            }
        }
        return ResponseEntity.ok(ApiResponse.ok("Producto registrado", p));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Producto>> actualizar(@PathVariable Long id, @RequestBody ProductoRequest req){
        Producto p = productoRepo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        Categoria cat = catRepo.findById(req.getCategoriaId()).orElseThrow(()->new RuntimeException("Categoría no encontrada"));
        p.setNombre(req.getNombre()); p.setCodigoBarrasBase(req.getCodigoBarrasBase());
        p.setCategoria(cat); p.setPrecioCompra(req.getPrecioCompra()); p.setPrecioVenta(req.getPrecioVenta());
        p.setDescripcion(req.getDescripcion());
        return ResponseEntity.ok(ApiResponse.ok("Actualizado", productoRepo.save(p)));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<ApiResponse<Void>> estado(@PathVariable Long id, @RequestParam Boolean activo){
        Producto p = productoRepo.findById(id).orElseThrow(()->new RuntimeException("No encontrado"));
        p.setActivo(activo); productoRepo.save(p);
        return ResponseEntity.ok(ApiResponse.ok("Estado actualizado", null));
    }
}