package com.laptop.stock.controller;

import com.laptop.stock.model.Laptop;
import com.laptop.stock.service.LaptopService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/laptops")
public class LaptopController {

    @Autowired
    private LaptopService laptopService;

    @GetMapping
    public List<Laptop> getAllLaptops() {
        return laptopService.getAllLaptops();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Laptop> getLaptopById(@PathVariable Long id) {
        Laptop laptop = laptopService.getLaptopById(id);
        if (laptop != null) {
            return ResponseEntity.ok(laptop);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Laptop> createLaptop(@RequestBody Laptop laptop) {
        laptopService.saveLaptop(laptop);
        return ResponseEntity.ok(laptop);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateLaptop(@PathVariable Long id, @RequestBody Laptop laptop) {
        laptop.setId(id);
        laptopService.updateLaptop(laptop); // Uses Stored Procedure
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLaptop(@PathVariable Long id) {
        laptopService.deleteLaptop(id); // Uses Stored Procedure
        return ResponseEntity.ok().build();
    }
}
