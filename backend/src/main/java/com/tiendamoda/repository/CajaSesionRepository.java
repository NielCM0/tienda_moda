package com.tiendamoda.repository;
import com.tiendamoda.entity.CajaSesion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface CajaSesionRepository extends JpaRepository<CajaSesion,Long> {
    Optional<CajaSesion> findByUsuarioIdAndSucursalIdAndEstado(Long uid,Long sid,String estado);
}