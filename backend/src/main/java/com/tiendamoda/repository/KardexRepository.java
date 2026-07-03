package com.tiendamoda.repository;
import com.tiendamoda.entity.Kardex;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
public interface KardexRepository extends JpaRepository<Kardex,Long> {
    @Query("SELECT k FROM Kardex k JOIN k.variante v WHERE v.producto.id=:pid AND k.sucursal.id=:sid ORDER BY k.id DESC")
    List<Kardex> findByProductoAndSucursal(Long pid, Long sid);
}