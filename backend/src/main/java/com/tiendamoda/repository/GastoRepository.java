package com.tiendamoda.repository;
import com.tiendamoda.entity.Gasto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
public interface GastoRepository extends JpaRepository<Gasto,Long> {
    List<Gasto> findByCajaSesionId(Long sesionId);
    @Query("SELECT COALESCE(SUM(g.monto),0) FROM Gasto g WHERE g.cajaSesion.id=:id")
    Double sumBySesion(Long id);
}