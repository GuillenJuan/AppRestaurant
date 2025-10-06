import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

// Representa la tabla orden_item en la base de datos
@Entity({ name: "orden_item" })
export class OrdenItemEntity {
  @PrimaryGeneratedColumn()
  order_item_id!: number; // ID autoincremental del ítem de orden

  @Column()
  orden_id!: number;      // Relación con la orden

  @Column()
  item_id!: number;       // Relación con el producto/menu_item

  @Column()
  cantidad!: number;      // Cantidad de productos en esta línea

  @Column({ type: "numeric", precision: 10, scale: 2 })
  precio_en_el_momento!: number; // Precio individual en ese momento
}