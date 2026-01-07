package com.laptop.stock.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.time.LocalDate;

public class StoredProcedures {

    public static void updateLaptop(Long id, String brand, String model, Integer stockQuantity, Double price, LocalDate createdDate) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:default:connection")) {
            String sql = "UPDATE laptop SET brand = ?, model = ?, stock_quantity = ?, price = ?, created_date = ? WHERE id = ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setString(1, brand);
                ps.setString(2, model);
                ps.setInt(3, stockQuantity);
                ps.setDouble(4, price);
                ps.setObject(5, createdDate);
                ps.setLong(6, id);
                ps.executeUpdate();
            }
        }
    }

    public static void deleteLaptop(Long id) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:default:connection")) {
            String sql = "DELETE FROM laptop WHERE id = ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setLong(1, id);
                ps.executeUpdate();
            }
        }
    }
}
