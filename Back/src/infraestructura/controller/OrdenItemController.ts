import { Request, Response } from "express";
import { OrdenItemApplicationService } from "../../application/OrdenItemApplicationService";
import { OrdenItem } from "../../domain/OrdenItem";

// El controller es el "traductor" entre las rutas HTTP y la lógica del negocio
export class OrdenItemController {
  private app: OrdenItemApplicationService;

  constructor(app: OrdenItemApplicationService) {
    this.app = app;
  }

  // POST /orden-items: crear ítem en una orden
  async createOrdenItem(req: Request, res: Response): Promise<Response> {
    try {
      // Desestructuramos los campos esperados del body
      const { orden_id, item_id, cantidad, precio_en_el_momento } = req.body;
      if (!orden_id || !item_id || !cantidad || !precio_en_el_momento) {
        return res.status(400).json({ error: "Faltan datos para crear el ítem de orden." });
      }

      // Armamos el objeto del modelo de dominio (sin id, porque lo crea la BD)
      const item: Omit<OrdenItem, "id"> = {
        orden_id,
        item_id,
        cantidad,
        precio_en_el_momento
      };

      // Llamamos al service para crear el ítem
      const id = await this.app.createOrdenItem(item);
      return res.status(201).json({ id, message: "Ítem de orden creado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // GET /orden-items/:id: traer un ítem por su id
  async getOrdenItemById(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const item = await this.app.getOrdenItemById(id);
      if (!item) return res.status(404).json({ error: "Ítem de orden no encontrado." });
      return res.json(item);
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // GET /orden-items: traer TODOS los ítems de todas las órdenes
  async getAllOrdenItems(req: Request, res: Response): Promise<Response> {
    try {
      const items = await this.app.getAllOrdenItems();
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ error: "Error al obtener los ítems de orden." });
    }
  }

  // GET /orden-items/por-orden/:orden_id: traer TODOS los ítems de UNA orden
  async getOrdenItemsByOrden(req: Request, res: Response): Promise<Response> {
    try {
      const orden_id = parseInt(req.params.orden_id);
      if (isNaN(orden_id)) return res.status(400).json({ error: "orden_id inválido" });

      const items = await this.app.getOrdenItemsByOrden(orden_id);
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ error: "Error al obtener los ítems de esta orden." });
    }
  }

  // PUT /orden-items/:id: actualizar un ítem de orden
  async updateOrdenItem(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const { orden_id, item_id, cantidad, precio_en_el_momento } = req.body;

      // Solo actualizamos los campos que vengan en el body (parcial)
      const updated = await this.app.updateOrdenItem(id, {
        orden_id,
        item_id,
        cantidad,
        precio_en_el_momento
      });

      if (!updated) return res.status(404).json({ error: "Ítem de orden no encontrado." });
      return res.json({ message: "Ítem de orden actualizado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // DELETE /orden-items/:id: eliminar ítem de orden
  async deleteOrdenItem(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const eliminado = await this.app.deleteOrdenItem(id);
      if (!eliminado) return res.status(404).json({ error: "Ítem de orden no encontrado." });
      return res.json({ message: "Ítem de orden eliminado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }
}
