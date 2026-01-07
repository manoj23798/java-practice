package com.laptop.stock.config;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

@Configuration
public class DatabaseInitializer {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @PostConstruct
    public void init() {
        try {
            // Create UPDATE_LAPTOP procedure
            jdbcTemplate.execute("DROP PROCEDURE IF EXISTS UPDATE_LAPTOP");
            jdbcTemplate.execute("""
                CREATE PROCEDURE UPDATE_LAPTOP(
                    IN p_id BIGINT,
                    IN p_brand VARCHAR(255),
                    IN p_model VARCHAR(255),
                    IN p_stock_quantity INT,
                    IN p_price DOUBLE,
                    IN p_created_date DATE
                )
                BEGIN
                    UPDATE laptop 
                    SET brand = p_brand, 
                        model = p_model, 
                        stock_quantity = p_stock_quantity, 
                        price = p_price, 
                        created_date = p_created_date 
                    WHERE id = p_id;
                END
            """);

            // Create DELETE_LAPTOP procedure
            jdbcTemplate.execute("DROP PROCEDURE IF EXISTS DELETE_LAPTOP");
            jdbcTemplate.execute("""
                CREATE PROCEDURE DELETE_LAPTOP(
                    IN p_id BIGINT
                )
                BEGIN
                    DELETE FROM laptop WHERE id = p_id;
                END
            """);
            
            System.out.println("Stored Procedures initialized successfully.");
        } catch (Exception e) {
            System.err.println("Error initializing stored procedures: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
