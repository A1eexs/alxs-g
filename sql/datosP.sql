
USE alxs_g;

-- Categorias iniciales
INSERT IGNORE INTO categorias (nombre) VALUES
('Playeras'),
('Gorras'),
('Jeans'),
('Shorts'),
('Sudaderas');

-- Productos iniciales de ALXS.G
INSERT IGNORE INTO productos
(codigo, categoria_id, nombre, descripcion, genero, precio)
VALUES
('ALX-001', (SELECT id FROM categorias WHERE nombre = 'Playeras'),
 'Playera Oversize Essential', 'Playera de corte amplio',
 'Caballero', 159.00),

('ALX-002', (SELECT id FROM categorias WHERE nombre = 'Playeras'),
 'Baby Tee Urban', 'Playera moderna de corte corto',
 'Dama', 129.00),

('ALX-003', (SELECT id FROM categorias WHERE nombre = 'Gorras'),
 'Gorra Street Classic', 'Gorra urbana de seis paneles',
 'Unisex', 115.00),

('ALX-004', (SELECT id FROM categorias WHERE nombre = 'Jeans'),
 'Jeans Straight Denim', 'Jeans de corte recto',
 'Caballero', 289.00),

('ALX-005', (SELECT id FROM categorias WHERE nombre = 'Jeans'),
 'Jeans Wide Leg', 'Jeans de pierna ancha',
 'Dama', 299.00),

('ALX-006', (SELECT id FROM categorias WHERE nombre = 'Shorts'),
 'Short Cargo', 'Short urbano con bolsillos',
 'Caballero', 185.00),

('ALX-007', (SELECT id FROM categorias WHERE nombre = 'Shorts'),
 'Short Denim', 'Short de mezclilla',
 'Dama', 169.00),

('ALX-008', (SELECT id FROM categorias WHERE nombre = 'Sudaderas'),
 'Hoodie Essential', 'Sudadera con capucha',
 'Unisex', 329.00);

-- Existencias de cada talla y color
INSERT IGNORE INTO variantes
(producto_id, talla, color, stock)
VALUES
((SELECT id FROM productos WHERE codigo = 'ALX-001'), 'M', 'Negro', 8),
((SELECT id FROM productos WHERE codigo = 'ALX-001'), 'L', 'Negro', 5),
((SELECT id FROM productos WHERE codigo = 'ALX-001'), 'M', 'Blanco', 6),

((SELECT id FROM productos WHERE codigo = 'ALX-002'), 'S', 'Blanco', 7),
((SELECT id FROM productos WHERE codigo = 'ALX-002'), 'M', 'Negro', 4),

((SELECT id FROM productos WHERE codigo = 'ALX-003'), 'Unica', 'Negro', 10),
((SELECT id FROM productos WHERE codigo = 'ALX-003'), 'Unica', 'Beige', 6),

((SELECT id FROM productos WHERE codigo = 'ALX-004'), '32', 'Azul', 6),
((SELECT id FROM productos WHERE codigo = 'ALX-004'), '34', 'Azul', 4),

((SELECT id FROM productos WHERE codigo = 'ALX-005'), 'S', 'Azul', 5),
((SELECT id FROM productos WHERE codigo = 'ALX-005'), 'M', 'Azul', 7),

((SELECT id FROM productos WHERE codigo = 'ALX-006'), 'M', 'Beige', 8),
((SELECT id FROM productos WHERE codigo = 'ALX-006'), 'L', 'Negro', 6),

((SELECT id FROM productos WHERE codigo = 'ALX-007'), 'S', 'Azul', 4),
((SELECT id FROM productos WHERE codigo = 'ALX-007'), 'M', 'Azul', 6),

((SELECT id FROM productos WHERE codigo = 'ALX-008'), 'M', 'Gris', 8),
((SELECT id FROM productos WHERE codigo = 'ALX-008'), 'L', 'Negro', 5);

-- Sp para obtener productos
DELIMITER //

CREATE PROCEDURE sp_obtener_productos()
BEGIN
    SELECT
        p.id,
        p.codigo,
        p.nombre AS producto,
		p.descripcion,
        c.nombre AS categoria,
        p.genero,
        p.precio,
        p.imagen_url
    FROM productos p
    INNER JOIN categorias c
        ON p.categoria_id = c.id
    ORDER BY p.id;
END //

DELIMITER ;


CALL sp_obtener_productos();

-- 

SELECT
    p.nombre AS producto,
    v.talla,
    v.color,
    v.stock
FROM variantes v
INNER JOIN productos p
    ON v.producto_id = p.id
ORDER BY p.id, v.id;

SELECT COUNT(*) AS total_productos
FROM productos;

