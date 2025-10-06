import { OrdenItem } from "./OrdenItem";

export interface OrdenItemPort {
  createOrdenItem(item: Omit<OrdenItem, "id">): Promise<number>;
  getOrdenItemById(id: number): Promise<OrdenItem | null>;
  getAllOrdenItems(): Promise<OrdenItem[]>;
  getOrdenItemsByOrden(orden_id: number): Promise<OrdenItem[]>; // Traer todos los items de una orden
  updateOrdenItem(id: number, item: Partial<OrdenItem>): Promise<boolean>;
  deleteOrdenItem(id: number): Promise<boolean>;
}