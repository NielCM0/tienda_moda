package com.tiendamoda.repository;
import com.tiendamoda.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ClienteRepository extends JpaRepository<Cliente,Long> {
    List<Cliente> findByNombreContainingIgnoreCaseOrDocumentoContaining(String nombre,String doc);
}