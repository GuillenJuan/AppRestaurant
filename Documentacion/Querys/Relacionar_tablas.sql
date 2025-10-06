-- Usar el esquema restaurante_db
SET search_path TO restaurante_db;

-- Relación: menu_item ➜ menu
-- ALTER TABLE menu_item
-- ADD CONSTRAINT fk_menu_item_menu
-- FOREIGN KEY (menu_id)
-- REFERENCES menu(menu_id)
-- ON DELETE CASCADE;

-- Relación: orden ➜ clientes
ALTER TABLE orden
ADD CONSTRAINT fk_orden_cliente
FOREIGN KEY (cliente_id)
REFERENCES cliente(cliente_id)
ON DELETE SET NULL;

-- Relación: orden ➜ user
ALTER TABLE orden
ADD CONSTRAINT fk_orden_user
FOREIGN KEY (id_user)
REFERENCES "user"(id_user)
ON DELETE SET NULL;

-- Relación: orden_item ➜ orden
ALTER TABLE orden_item
ADD CONSTRAINT fk_orden_item_orden
FOREIGN KEY (orden_id)
REFERENCES orden(orden_id)
ON DELETE CASCADE;

-- Relación: orden_item ➜ menu_item
ALTER TABLE orden_item
ADD CONSTRAINT fk_orden_item_menu_item
FOREIGN KEY (item_id)
REFERENCES menu_item(item_id)
ON DELETE CASCADE;
