import { Orden } from "./Orden";

export interface OrdenPort {
  createOrden(orden: Omit<Orden, "id">): Promise<number>;
  getOrdenById(id: number): Promise<Orden | null>;
  getAllOrdenes(): Promise<Orden[]>;
  updateOrden(id: number, orden: Partial<Orden>): Promise<boolean>;
  deleteOrden(id: number): Promise<boolean>;
}