package com.tiendamoda.exception;
import com.tiendamoda.dto.response.ApiResponse;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiResponse<?>> handle(RuntimeException e){
        return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
    }
}