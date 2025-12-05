-- ========================================
-- CONSULTAS SQL - PokeMart TCG
-- ========================================

USE pokemartdb;

-- ========================================
-- 1. CONSULTAS DE USUARIOS
-- ========================================

-- Ver todos los usuarios
SELECT * FROM users;

-- Ver usuario específico por ID
SELECT * FROM users WHERE id = 1;

-- Ver usuario específico por nombre
SELECT * FROM users WHERE username = 'testuser';

-- Ver usuarios ordenados por dinero (más rico a más pobre)
SELECT id, username, dinero FROM users ORDER BY dinero DESC;

-- Ver usuarios con menos dinero
SELECT id, username, dinero FROM users ORDER BY dinero ASC;

-- Contar cuántos usuarios hay
SELECT COUNT(*) as total_usuarios FROM users;

-- Ver dinero total en circulación
SELECT SUM(dinero) as dinero_total FROM users;

-- Ver promedio de dinero por usuario
SELECT AVG(dinero) as promedio_dinero FROM users;

-- ========================================
-- 2. CONSULTAS DE PRODUCTOS
-- ========================================

-- Ver todos los productos
SELECT * FROM products;

-- Ver productos ordenados por precio
SELECT id, name, price, set_name FROM products ORDER BY price DESC;

-- Ver productos de un set específico
SELECT * FROM products WHERE set_name = 'Base Set';

-- Ver producto más caro
SELECT * FROM products ORDER BY price DESC LIMIT 1;

-- Ver producto más barato
SELECT * FROM products ORDER BY price ASC LIMIT 1;

-- Contar cuántos productos hay
SELECT COUNT(*) as total_productos FROM products;

-- Ver precio promedio de productos
SELECT AVG(price) as precio_promedio FROM products;

-- Buscar producto por nombre
SELECT * FROM products WHERE name LIKE '%Charizard%';

-- Ver producto específico por ID
SELECT * FROM products WHERE id = 1;

-- ========================================
-- 2.1. GESTIÓN DE PRODUCTOS (CRUD)
-- ========================================

-- Agregar un nuevo producto
/*
INSERT INTO products (name, price, card_id, set_name) 
VALUES ('Mew', 500, 'base1/53', 'Base Set');
*/

-- Actualizar precio de un producto
/*
UPDATE products 
SET price = 400 
WHERE id = 1;
*/

-- Actualizar nombre de un producto
/*
UPDATE products 
SET name = 'Charizard Shiny' 
WHERE id = 1;
*/

-- Actualizar todo un producto
/*
UPDATE products 
SET name = 'Mewtwo EX', 
    price = 600, 
    card_id = 'base1/10', 
    set_name = 'Base Set Extended'
WHERE id = 9;
*/

-- Eliminar un producto
/*
DELETE FROM products WHERE id = 15;
*/

-- Ver productos agregados recientemente
SELECT * FROM products ORDER BY id DESC LIMIT 5;

-- ========================================
-- 3. CONSULTAS DE CARRITOS
-- ========================================

-- Ver todos los items en carritos
SELECT 
    c.id as cart_item_id,
    u.username,
    p.name as producto,
    c.quantity as cantidad,
    p.price as precio_unitario,
    (c.quantity * p.price) as precio_total
FROM cart_items c
JOIN users u ON c.user_id = u.id
JOIN products p ON c.product_id = p.id;

-- Ver carrito de un usuario específico
SELECT 
    p.name as producto,
    c.quantity as cantidad,
    p.price as precio_unitario,
    (c.quantity * p.price) as precio_total
FROM cart_items c
JOIN products p ON c.product_id = p.id
WHERE c.user_id = 1;

-- Ver total del carrito de un usuario
SELECT 
    u.username,
    COUNT(c.id) as items_diferentes,
    SUM(c.quantity) as total_cartas,
    SUM(c.quantity * p.price) as precio_total
FROM cart_items c
JOIN users u ON c.user_id = u.id
JOIN products p ON c.product_id = p.id
WHERE c.user_id = 1
GROUP BY u.username;

-- Ver todos los carritos con totales
SELECT 
    u.id,
    u.username,
    COUNT(c.id) as items_diferentes,
    SUM(c.quantity) as total_cartas,
    SUM(c.quantity * p.price) as precio_total
FROM users u
LEFT JOIN cart_items c ON c.user_id = u.id
LEFT JOIN products p ON c.product_id = p.id
GROUP BY u.id, u.username;

-- Ver usuarios con carritos vacíos
SELECT u.id, u.username 
FROM users u
LEFT JOIN cart_items c ON c.user_id = u.id
WHERE c.id IS NULL;

-- Ver usuarios con carritos activos
SELECT DISTINCT u.id, u.username 
FROM users u
INNER JOIN cart_items c ON c.user_id = u.id;

-- ========================================
-- 4. CONSULTAS DE INVENTARIOS
-- ========================================

-- Ver todos los inventarios
SELECT 
    i.id as inventory_id,
    u.username,
    p.name as producto,
    i.quantity as cantidad,
    p.price as valor_unitario,
    (i.quantity * p.price) as valor_total
FROM inventory_items i
JOIN users u ON i.user_id = u.id
JOIN products p ON i.product_id = p.id;

-- Ver inventario de un usuario específico
SELECT 
    p.name as producto,
    p.set_name as set,
    i.quantity as cantidad,
    p.price as valor_unitario,
    (i.quantity * p.price) as valor_total
FROM inventory_items i
JOIN products p ON i.product_id = p.id
WHERE i.user_id = 1
ORDER BY (i.quantity * p.price) DESC;

-- Ver valor total del inventario por usuario
SELECT 
    u.id,
    u.username,
    u.dinero as dinero_actual,
    COUNT(DISTINCT i.product_id) as tipos_cartas,
    SUM(i.quantity) as total_cartas,
    SUM(i.quantity * p.price) as valor_inventario,
    (u.dinero + SUM(i.quantity * p.price)) as patrimonio_total
FROM users u
LEFT JOIN inventory_items i ON i.user_id = u.id
LEFT JOIN products p ON i.product_id = p.id
GROUP BY u.id, u.username, u.dinero;

-- Ver usuario con más cartas
SELECT 
    u.username,
    SUM(i.quantity) as total_cartas
FROM users u
JOIN inventory_items i ON i.user_id = u.id
GROUP BY u.id, u.username
ORDER BY total_cartas DESC
LIMIT 1;

-- Ver usuario con inventario más valioso
SELECT 
    u.username,
    SUM(i.quantity * p.price) as valor_inventario
FROM users u
JOIN inventory_items i ON i.user_id = u.id
JOIN products p ON i.product_id = p.id
GROUP BY u.id, u.username
ORDER BY valor_inventario DESC
LIMIT 1;

-- Ver usuarios sin cartas
SELECT u.id, u.username 
FROM users u
LEFT JOIN inventory_items i ON i.user_id = u.id
WHERE i.id IS NULL;

-- Ver carta más popular (más cantidad total)
SELECT 
    p.name,
    p.set_name,
    SUM(i.quantity) as cantidad_total
FROM inventory_items i
JOIN products p ON i.product_id = p.id
GROUP BY p.id, p.name, p.set_name
ORDER BY cantidad_total DESC;

-- ========================================
-- 5. ESTADÍSTICAS GENERALES
-- ========================================

-- Resumen general del sistema
SELECT 
    (SELECT COUNT(*) FROM users) as total_usuarios,
    (SELECT SUM(dinero) FROM users) as dinero_total,
    (SELECT COUNT(*) FROM products) as total_productos,
    (SELECT COUNT(*) FROM inventory_items) as total_compras,
    (SELECT SUM(quantity) FROM inventory_items) as total_cartas_vendidas;

-- Ver actividad por usuario (compras realizadas)
SELECT 
    u.username,
    u.dinero,
    COALESCE(COUNT(i.id), 0) as compras_diferentes,
    COALESCE(SUM(i.quantity), 0) as total_cartas,
    COALESCE(SUM(i.quantity * p.price), 0) as gastado,
    (30000 - u.dinero) as dinero_gastado_real
FROM users u
LEFT JOIN inventory_items i ON i.user_id = u.id
LEFT JOIN products p ON i.product_id = p.id
GROUP BY u.id, u.username, u.dinero;

-- Ver productos más vendidos
SELECT 
    p.name,
    p.set_name,
    p.price,
    COALESCE(SUM(i.quantity), 0) as unidades_vendidas,
    COALESCE(SUM(i.quantity * p.price), 0) as ingresos_generados
FROM products p
LEFT JOIN inventory_items i ON i.product_id = p.id
GROUP BY p.id, p.name, p.set_name, p.price
ORDER BY unidades_vendidas DESC;

-- Ver productos sin ventas
SELECT 
    p.name,
    p.set_name,
    p.price
FROM products p
LEFT JOIN inventory_items i ON i.product_id = p.id
WHERE i.id IS NULL;

-- ========================================
-- 6. CONSULTAS DE VERIFICACIÓN
-- ========================================

-- Verificar integridad: usuarios
SELECT 'users' as tabla, COUNT(*) as registros FROM users
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'cart_items', COUNT(*) FROM cart_items
UNION ALL
SELECT 'inventory_items', COUNT(*) FROM inventory_items;

-- Ver estructura de la tabla users
DESCRIBE users;

-- Ver estructura de la tabla products
DESCRIBE products;

-- Ver estructura de la tabla cart_items
DESCRIBE cart_items;

-- Ver estructura de la tabla inventory_items
DESCRIBE inventory_items;

-- ========================================
-- 7. CONSULTAS DE LIMPIEZA (CUIDADO!)
-- ========================================

-- CUIDADO: Estas consultas borran datos

-- Limpiar carrito de un usuario
-- DELETE FROM cart_items WHERE user_id = 1;

-- Limpiar todos los carritos
-- DELETE FROM cart_items;

-- Limpiar inventario de un usuario
-- DELETE FROM inventory_items WHERE user_id = 1;

-- Limpiar todos los inventarios
-- DELETE FROM inventory_items;

-- Borrar un usuario (también borra su carrito e inventario)
-- DELETE FROM users WHERE id = 1;

-- RESET COMPLETO (ELIMINA TODO!)
-- DELETE FROM inventory_items;
-- DELETE FROM cart_items;
-- DELETE FROM users;
-- DELETE FROM products;

-- ========================================
-- 8. CONSULTAS DE ACTUALIZACIÓN
-- ========================================

-- Dar dinero a un usuario
-- UPDATE users SET dinero = dinero + 10000 WHERE id = 1;

-- Quitar dinero a un usuario
-- UPDATE users SET dinero = dinero - 5000 WHERE id = 1;

-- Resetear dinero de un usuario
-- UPDATE users SET dinero = 30000 WHERE id = 1;

-- Cambiar precio de un producto
-- UPDATE products SET price = 500 WHERE id = 1;

-- Cambiar cantidad en inventario
-- UPDATE inventory_items SET quantity = quantity + 5 WHERE id = 1;

-- ========================================
-- 9. CONSULTAS PARA REPORTES
-- ========================================

-- Reporte: Top 5 usuarios más ricos
SELECT 
    username,
    dinero,
    COALESCE(SUM(i.quantity), 0) as total_cartas,
    COALESCE(SUM(i.quantity * p.price), 0) as valor_inventario
FROM users u
LEFT JOIN inventory_items i ON i.user_id = u.id
LEFT JOIN products p ON i.product_id = p.id
GROUP BY u.id, u.username, u.dinero
ORDER BY dinero DESC
LIMIT 5;

-- Reporte: Top 5 coleccionistas (más cartas)
SELECT 
    username,
    dinero,
    SUM(i.quantity) as total_cartas,
    SUM(i.quantity * p.price) as valor_inventario
FROM users u
JOIN inventory_items i ON i.user_id = u.id
JOIN products p ON i.product_id = p.id
GROUP BY u.id, u.username, u.dinero
ORDER BY total_cartas DESC
LIMIT 5;

-- Reporte: Top 5 productos más vendidos
SELECT 
    p.name,
    p.set_name,
    p.price,
    SUM(i.quantity) as unidades_vendidas,
    COUNT(DISTINCT i.user_id) as usuarios_diferentes
FROM products p
JOIN inventory_items i ON i.product_id = p.id
GROUP BY p.id, p.name, p.set_name, p.price
ORDER BY unidades_vendidas DESC
LIMIT 5;

-- ========================================
-- FIN DE CONSULTAS
-- ========================================
