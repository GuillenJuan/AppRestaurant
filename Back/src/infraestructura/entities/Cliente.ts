import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

// Le decimos a TypeORM que esta clase representa una tabla llamada 'cliente'
@Entity({ name: "cliente" })
export class Cliente {
  // Esta es la columna primaria, el ID, que se genera automaticamente
  @PrimaryGeneratedColumn()
  cliente_id!: number;

  // Columna para el nombre del cliente
  @Column({ type: "character varying", length: 255 })
  cliente_nombre!: string;

  // Columna para el email del cliente
  @Column({ type: "character varying", length: 255 })
  cliente_email!: string;

  // Columna para el telefono del cliente
  @Column({ type: "character varying", length: 255 })
  cliente_telefono!: string;
}
