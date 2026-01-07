package com.laptop.stock.service;

import com.laptop.stock.model.Laptop;
import com.laptop.stock.repository.LaptopRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class LaptopService {

    @Autowired
    private LaptopRepository laptopRepository;

    @Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    public List<Laptop> getAllLaptops() {
        return laptopRepository.findAll();
    }

    public Laptop getLaptopById(Long id) {
        return laptopRepository.findById(id).orElse(null);
    }

    public void saveLaptop(Laptop laptop) {
        laptopRepository.save(laptop);
    }

    // Using Stored Procedure via JdbcTemplate
    public void updateLaptop(Laptop laptop) {
        jdbcTemplate.update("CALL UPDATE_LAPTOP(?, ?, ?, ?, ?, ?)",
                laptop.getId(),
                laptop.getBrand(),
                laptop.getModel(),
                laptop.getStockQuantity(),
                laptop.getPrice(),
                laptop.getCreatedDate());
    }

    // Using Stored Procedure via JdbcTemplate
    public void deleteLaptop(Long id) {
        jdbcTemplate.update("CALL DELETE_LAPTOP(?)", id);
    }
}
