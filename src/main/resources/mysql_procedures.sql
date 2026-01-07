DELIMITER //

CREATE PROCEDURE IF NOT EXISTS UPDATE_LAPTOP(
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
END //

CREATE PROCEDURE IF NOT EXISTS DELETE_LAPTOP(
    IN p_id BIGINT
)
BEGIN
    DELETE FROM laptop WHERE id = p_id;
END //

DELIMITER ;
