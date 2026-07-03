package com.tiendamoda.repository;
import com.tiendamoda.entity.Venta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
public interface VentaRepository extends JpaRepository<Venta,Long> {
    @Query("SELECT v FROM Venta v WHERE v.sucursal.id=:sid ORDER BY v.id DESC")
    List<Venta> findBySucursalId(Long sid);
    @Query("SELECT COALESCE(SUM(v.total),0) FROM Venta v WHERE v.sucursal.id=:sid AND v.estado='completada' AND FUNCTION('DATE',v.fecha)=FUNCTION('CURDATE')")
    Double sumVentasHoy(Long sid);
    @Query("SELECT COALESCE(SUM(v.total),0) FROM Venta v WHERE v.sucursal.id=:sid AND v.estado='completada' AND FUNCTION('MONTH',v.fecha)=FUNCTION('MONTH',FUNCTION('NOW')) AND FUNCTION('YEAR',v.fecha)=FUNCTION('YEAR',FUNCTION('NOW'))")
    Double sumVentasMes(Long sid);
}