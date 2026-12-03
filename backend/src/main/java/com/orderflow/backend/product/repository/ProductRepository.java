package com.orderflow.backend.product.repository;

import com.orderflow.backend.product.entity.Product;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, UUID> {
  Optional<Product> findBySku(String sku);

  boolean existsBySku(String sku);
}
