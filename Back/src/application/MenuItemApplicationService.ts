import { MenuItem } from "../domain/MenuItem";
import { MenuItemPort } from "../domain/MenuItemPort";

// El Application Service orquesta la lógica de productos/menu
export class MenuItemApplicationService {
  private port: MenuItemPort;

  constructor(port: MenuItemPort) {
    this.port = port;
  }

  // Crear un nuevo producto/plato
  async createMenuItem(item: Omit<MenuItem, "id">): Promise<number> {
    return this.port.createMenuItem(item);
  }

  // Buscar un producto/plato por id
  async getMenuItemById(id: number): Promise<MenuItem | null> {
    return this.port.getMenuItemById(id);
  }

  // Listar todos los productos/platos
  async getAllMenuItems(): Promise<MenuItem[]> {
    return this.port.getAllMenuItems();
  }

  // Actualizar un producto/plato
  async updateMenuItem(id: number, menuItem: Partial<MenuItem>): Promise<boolean> {
    const existingMenuItem = await this.port.getMenuItemById(id);
    if (!existingMenuItem) {
      throw new Error("Producto/Plato no encontrado");
    }
    return this.port.updateMenuItem(id, menuItem);
  }

  // Eliminar un producto/plato
  async deleteMenuItem(id: number): Promise<boolean> {
    return this.port.deleteMenuItem(id);
  }
}

