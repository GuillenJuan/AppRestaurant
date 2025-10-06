import { OrdenItem } from "../domain/OrdenItem";
import { OrdenItemPort } from "../domain/OrdenItemPort";

// Este service es el cerebro de la lógica de ítems de orden
export class OrdenItemApplicationService {
  private port: OrdenItemPort;

  constructor(port: OrdenItemPort) {
    this.port = port;
  }

  // Crear un nuevo ítem de orden (detalle)
  async createOrdenItem(orderitem: Omit<OrdenItem, "id">): Promise<number> {
    return this.port.createOrdenItem(orderitem);
  }

  // Traer un ítem de orden por su id
  async getOrdenItemById(id: number): Promise<OrdenItem | null> {
    return this.port.getOrdenItemById(id);
  }

  // Listar TODOS los ítems de TODAS las órdenes
  async getAllOrdenItems(): Promise<OrdenItem[]> {
    return this.port.getAllOrdenItems();
  }

  // Listar TODOS los ítems de UNA orden
  async getOrdenItemsByOrden(orden_id: number): Promise<OrdenItem[]> {
    return this.port.getOrdenItemsByOrden(orden_id);
  }

  // Actualizar un ítem de orden (ejemplo: cambiar cantidad)
  async updateOrdenItem(id: number, item: Partial<OrdenItem>): Promise<boolean> {
    const existingItem = await this.port.getOrdenItemById(id);
    if (!existingItem) {
      throw new Error("Ítem de orden no encontrado");
    }
    return this.port.updateOrdenItem(id, item);
  }

  // Eliminar un ítem de orden
  async deleteOrdenItem(id: number): Promise<boolean> {
    return this.port.deleteOrdenItem(id);
  }
}
