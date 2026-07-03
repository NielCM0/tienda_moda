package com.tiendamoda.dto.request;
import lombok.Data;
import java.util.List;
@Data public class VentaRequest {
    private Long clienteId; private Long sucursalId; private Double total;
    private List<ItemVenta> carrito;
    @Data public static class ItemVenta {
        private Long varianteId; private Integer cantidad; private Double precio; private String nombre;
    }
}