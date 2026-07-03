package com.tiendamoda.repository;
import com.tiendamoda.entity.Empresa;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EmpresaRepository extends JpaRepository<Empresa,Long> {}