package com.laptop.stock.service;

import com.laptop.stock.model.Laptop;
import com.laptop.stock.model.Sale;
import com.laptop.stock.repository.LaptopRepository;
import com.laptop.stock.repository.SaleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SaleService {

    @Autowired
    private SaleRepository saleRepository;

    @Autowired
    private LaptopRepository laptopRepository;

    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }

    public Sale getSaleById(Long id) {
        return saleRepository.findById(id).orElse(null);
    }

    @Transactional
    public void recordSale(Sale sale) {
        // sales logic: deduct stock
        Laptop laptop = laptopRepository.findById(sale.getLaptop().getId()).orElseThrow(() -> new RuntimeException("Laptop not found"));
        
        if (laptop.getStockQuantity() < sale.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        laptop.setStockQuantity(laptop.getStockQuantity() - sale.getQuantity());
        laptopRepository.save(laptop); // Standard JPA for internal logic

        sale.setTotalPrice(laptop.getPrice() * sale.getQuantity());
        sale.setSaleDate(LocalDateTime.now());
        saleRepository.save(sale);
    }

    @Transactional
    public void cancelSale(Long saleId) {
        Sale sale = saleRepository.findById(saleId).orElseThrow(() -> new RuntimeException("Sale not found"));
        Laptop laptop = sale.getLaptop();
        
        laptop.setStockQuantity(laptop.getStockQuantity() + sale.getQuantity());
        laptopRepository.save(laptop);

        saleRepository.delete(sale);
    }
}
