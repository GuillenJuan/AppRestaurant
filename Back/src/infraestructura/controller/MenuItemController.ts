import { Request, Response } from "express";
import { MenuItemApplicationService } from "../../application/MenuItemApplicationService";
import { MenuItem } from "../../domain/MenuItem";

export class MenuItemController {
  private app: MenuItemApplicationService;

  constructor(app: MenuItemApplicationService) {
    this.app = app;
  }

  // Crear producto/plato
  async createMenuItem(req: Request, res: Response) {
    try {
      // Toma los datos del body
      const { nombre, precio, descripcion, disponible } = req.body;
      if (!nombre || precio === undefined) {
        return res.status(400).json({ error: "Faltan nombre o precio." });
      }
      // Armamos el objeto que espera el service (con los nombres correctos)
      const item: Omit<MenuItem, "id"> = {
        nombre,
        precio: Number(precio),
        descripcion,
        disponible: disponible !== undefined ? disponible : true,
      };
      const id = await this.app.createMenuItem(item);
      return res.status(201).json({ id, message: "Producto creado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // Traer producto por id
  async getMenuItemById(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
      const item = await this.app.getMenuItemById(id);
      if (!item) return res.status(404).json({ error: "Producto no encontrado." });
      return res.json(item);
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // Traer todos los productos/platos
  async getAllMenuItems(req: Request, res: Response): Promise<Response> {
    try {
      const items = await this.app.getAllMenuItems();
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // Actualizar producto/plato
  async updateMenuItem(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const { nombre, precio, descripcion, disponible } = req.body;

      const updated = await this.app.updateMenuItem(id, {
        nombre,
        precio: precio !== undefined ? Number(precio) : undefined,
        descripcion,
        disponible,
      });

      if (!updated) return res.status(404).json({ error: "Producto no encontrado." });
      return res.json({ message: "Producto actualizado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // Eliminar producto/plato
  async deleteMenuItem(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const eliminado = await this.app.deleteMenuItem(id);
      if (!eliminado) return res.status(404).json({ error: "Producto no encontrado." });
      return res.json({ message: "Producto eliminado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }
}