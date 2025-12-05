-- Script SQL para inicializar la base de datos manualmente
-- (Opcional, el backend lo hace automáticamente)

CREATE DATABASE IF NOT EXISTS pokemart_db;
USE pokemart_db;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    dinero INT NOT NULL DEFAULT 30000,
    fecha_registro DATETIME
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    card_id VARCHAR(50) NOT NULL,
    set_name VARCHAR(100)
);

-- Tabla de items del carrito
CREATE TABLE IF NOT EXISTS cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Tabla de inventario
CREATE TABLE IF NOT EXISTS inventory_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insertar productos iniciales
INSERT INTO products (name, price, card_id, set_name) VALUES
('Charizard', 350, 'base1/4', 'Base Set'),
('Blastoise', 280, 'base1/2', 'Base Set'),
('Venusaur', 260, 'base1/15', 'Base Set'),
('Pikachu', 150, 'base1/58', 'Base Set'),
('Alakazam', 200, 'base1/1', 'Base Set'),
('Machamp', 180, 'base1/8', 'Base Set'),
('Gyarados', 220, 'base1/6', 'Base Set'),
('Vaporeon', 180, 'base2-28', 'Base Set 2'),
('Mewtwo', 450, 'base1/10', 'Base Set'),
('Eevee', 120, 'base2/51', 'Jungle'),
('Raichu', 220, 'base1/14', 'Base Set'),
('Nidoking', 190, 'base1/11', 'Base Set'),
('Eevee', 130, 'base5-55', 'Base Set 2'),
('Eevee', 140, 'gym2-51', 'Gym Challenge');
