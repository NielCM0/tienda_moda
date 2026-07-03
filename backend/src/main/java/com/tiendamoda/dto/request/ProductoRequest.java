package com.tiendamoda.dto.request;
import lombok.Data;
import java.util.List;
@Data public class ProductoRequest {
    private String nombre; private String codigoBarrasBase; private Long categoriaId;
    private Double precioCompra; private Double precioVenta; private String descripcion;
    private List<VarianteRequest> variantes; private Long sucursalId;
    @Data public static class VarianteRequest {
        private String talla; private String color; private String codigo; private Integer stock;
    }
}