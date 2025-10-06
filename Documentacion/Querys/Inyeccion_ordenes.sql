SET search_path TO restaurante_db;

-- 1. CLIENTES
INSERT INTO cliente (cliente_nombre, cliente_email, cliente_telefono) VALUES
  ('Carlos Mendoza', 'carlos@email.com', '3214567890'),
  ('Ana Pérez', 'ana@email.com', '3201234567'),
  ('Sofía Morales', 'sofia@email.com', '3102223333');

-- 3. MENÚ
INSERT INTO menu (nombre, descripcion) VALUES
  ('Menú del Día', 'Platos principales y bebidas'),
  ('Menú Infantil', 'Opciones para niños');

-- 4. PRODUCTOS / MENU_ITEM (asume menú_id 1 y 2 existen)
INSERT INTO menu_item ( nombre, descripcion, precio) VALUES
  ( 'Sopa de Verduras', 'Sopa saludable', 12000),
  ( 'Pollo a la plancha', 'Con papas y ensalada', 18000),
  ( 'Hamburguesa Infantil', 'Hamburguesa y papas', 15000);

-- 5. ORDENES (asume cliente_id y id_user existen)
INSERT INTO orden (cliente_id, id_user, fecha_orden, total_precio, estado) VALUES
  (1, 55, '2024-06-28 12:00:00', 27000, 'pendiente'),
  (2, 55, '2024-05-28 13:30:00', 12000, 'pagada');

-- 6. ORDEN_ITEM (detalle de factura)
INSERT INTO orden_item (orden_id, item_id, cantidad, precio_en_el_momento) VALUES
  (1, 1, 1, 12000),   -- Orden 1, Sopa de Verduras
  (1, 2, 1, 18000),   -- Orden 1, Pollo a la plancha
  (2, 3, 1, 12000);   -- Orden 2, Hamburguesa Infantil

