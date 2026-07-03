package com.tiendamoda.repository;
import com.tiendamoda.entity.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface CategoriaRepository extends JpaRepository<Categoria,Long> {
    List<Categoria> findByActivoTrue();
}