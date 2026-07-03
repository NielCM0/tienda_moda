package com.tiendamoda.repository;
import com.tiendamoda.entity.InventarioSucursal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;
public interface InventarioSucursalRepository extends JpaRepository<InventarioSucursal,Long> {
    Optional<InventarioSucursal> findByVarianteIdAndSucursalId(Long varianteId, Long sucursalId);
    @Query("SELECT i FROM InventarioSucursal i WHERE i.sucursal.id = :sucId AND i.stockActual <= i.stockMinimo")
    List<InventarioSucursal> findBajoStock(Long sucId);
    @Query("SELECT COALESCE(SUM(i.stockActual),0) FROM InventarioSucursal i JOIN i.variante v WHERE v.producto.id = :pid AND i.sucursal.id = :sid")
    Integer sumStockByProductoAndSucursal(Long pid, Long sid);
}