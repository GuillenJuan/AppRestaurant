import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "menu_item" }) // Cambia el nombre según tu tabla real
export class MenuItemEntity {
  @PrimaryGeneratedColumn()
  item_id!: number;         // ID autoincremental

  @Column({ type: "character varying", length: 255 })
  item_nombre!: string;          // Nombre del producto/plato

  @Column({ type: "numeric", precision: 10, scale: 2 })
  item_precio!: number;          // Precio actual

  @Column({  type: "character varying", length: 255  })
  item_descripcion!: string;     // Descripción (opcional)

  @Column({ default: true })
  item_disponible!: boolean;     // Disponible o agotado
}
