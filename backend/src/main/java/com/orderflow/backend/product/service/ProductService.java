
package com.orderflow.backend.product.service;

import com.orderflow.backend.product.dto.CreateProductRequest;
import com.orderflow.backend.product.dto.ProductResponse;
import com.orderflow.backend.product.entity.Product;
import com.orderflow.backend.product.repository.ProductRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Transactional
    public ProductResponse create(CreateProductRequest request) {
        String sku = request.sku().trim();
        String name = request.name().trim();

        if (productRepository.existsBySku(sku)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Product with this SKU already exists");
        }

        Product product = new Product(
                sku,
                name,
                request.price(),
                request.stockQuantity());

        Product savedProduct = productRepository.save(product);

        return toResponse(savedProduct);
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(UUID id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"));

        return toResponse(product);
    }

    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getSku(),
                product.getName(),
                product.getPrice(),
                product.getStockQuantity());
    }
}
