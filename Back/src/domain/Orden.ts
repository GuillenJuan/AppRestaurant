export interface Orden {
  id: number;
  cliente_id: number;
  id_user: number;
  fecha_orden: Date;
  total_precio: number;
  estado: string;
}