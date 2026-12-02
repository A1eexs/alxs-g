
USE alxs_g;

-- Asignar imágenes a los productos del catálogo
UPDATE productos
SET imagen_url = '/img/productos/alx-001.jpg'
WHERE codigo = 'ALX-001';

UPDATE productos
SET imagen_url = '/img/productos/alx-002.jpg'
WHERE codigo = 'ALX-002';

UPDATE productos
SET imagen_url = '/img/productos/alx-003.jpg'
WHERE codigo = 'ALX-003';

UPDATE productos
SET imagen_url = '/img/productos/alx-004.jpg'
WHERE codigo = 'ALX-004';

UPDATE productos
SET imagen_url = '/img/productos/alx-005.jpg'
WHERE codigo = 'ALX-005';

UPDATE productos
SET imagen_url = '/img/productos/alx-006.jpg'
WHERE codigo = 'ALX-006';

UPDATE productos
SET imagen_url = '/img/productos/alx-007.jpg'
WHERE codigo = 'ALX-007';

UPDATE productos
SET imagen_url = '/img/productos/alx-008.jpg'
WHERE codigo = 'ALX-008';

SELECT codigo, nombre, imagen_url
FROM productos
ORDER BY id;