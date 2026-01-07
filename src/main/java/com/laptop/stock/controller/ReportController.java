package com.laptop.stock.controller;

import com.laptop.stock.model.Laptop;
import com.laptop.stock.service.LaptopService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private LaptopService laptopService;

    @GetMapping("/ending-stock")
    public Map<String, Object> endingStockReport() {
        Map<String, Object> response = new HashMap<>();
        response.put("reportTitle", "Ending Stock Report - " + LocalDate.now());
        response.put("laptops", laptopService.getAllLaptops());
        return response;
    }

    @GetMapping("/opening-stock")
    public Map<String, Object> openingStockReport() {
         Map<String, Object> response = new HashMap<>();
        response.put("reportTitle", "Next Day Opening Stock Report - " + LocalDate.now().plusDays(1));
        response.put("laptops", laptopService.getAllLaptops());
        return response;
    }
}
