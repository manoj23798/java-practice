package com.laptop.stock.repository;

import com.laptop.stock.model.Laptop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Repository
public interface LaptopRepository extends JpaRepository<Laptop, Long> {

    @Transactional
    @Modifying
    @Query(value = "CALL UPDATE_LAPTOP(:id, :brand, :model, :stockQuantity, :price, :createdDate)", nativeQuery = true)
    void updateLaptop(@Param("id") Long id, 
                      @Param("brand") String brand, 
                      @Param("model") String model, 
                      @Param("stockQuantity") Integer stockQuantity, 
                      @Param("price") Double price,
                      @Param("createdDate") LocalDate createdDate);

    @Transactional
    @Modifying
    @Query(value = "CALL DELETE_LAPTOP(:id)", nativeQuery = true)
    void deleteLaptop(@Param("id") Long id);
}
