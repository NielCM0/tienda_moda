package com.tiendamoda.dto.request;
import lombok.Data;
import java.util.List;
@Data public class CompraRequest {
    private Long proveedorId; private String comprobante; private Double total;
    private Long sucursalId; private List<ItemCompra> carrito;
    @Data public static class ItemCompra {
        private Long varianteId; private Integer cantidad; private Double costo;
    }
}