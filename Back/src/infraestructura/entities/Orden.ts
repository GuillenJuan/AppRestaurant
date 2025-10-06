import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:"orden"})
export class OrdenEntity  {
    @PrimaryGeneratedColumn()
    orden_id!: number;

    @Column()
    cliente_id!: number;

    @Column()
    id_user!: number;

   @Column({ type: "timestamp" })
  fecha_orden!: Date;  

  @Column({ type: "numeric", precision: 10, scale: 2 })
  total_precio!: number;
  @Column()
  estado!: string; // Estado de la orden (ej: "pendiente", "pagada", "anulada", etc.)

    }
  