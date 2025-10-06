import { Request, Response } from "express";
import { OrdenApplicationService } from "../../application/OrdenApplicationService";
import { Orden } from "../../domain/Orden";

export class OrdenController {
  private app: OrdenApplicationService;

  constructor(app: OrdenApplicationService) {
    this.app = app;
  }

  // POST /ordenes → crear orden
  async createOrden(req: Request, res: Response): Promise<Response> {
    try {
      const { cliente_id, id_user, fecha_orden, total_precio, estado } = req.body;
      if (!cliente_id || !id_user || !fecha_orden || !total_precio || !estado) {
        return res.status(400).json({ error: "Faltan datos para crear la orden." });
      }
      // Puedes agregar validaciones aquí si quieres
      const orden: Omit<Orden, "id"> = {
        cliente_id,
        id_user,
        fecha_orden: new Date(fecha_orden),
        total_precio: Number(total_precio),
        estado,
      };
      const id = await this.app.createOrden(orden);
      return res.status(201).json({ id, message: "Orden creada correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // GET /ordenes/:id → obtener orden por id
  async getOrdenById(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const orden = await this.app.getOrdenById(id);
      if (!orden) return res.status(404).json({ error: "Orden no encontrada." });
      return res.json(orden);
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // GET /ordenes → obtener todas las ordenes
  async getAllOrdenes(req: Request, res: Response): Promise<Response> {
    try {
      const ordenes = await this.app.getAllOrdenes();
      return res.json(ordenes);
    } catch (error) {
      return res.status(500).json({ error: "Error al obtener las órdenes." });
    }
  }

  // PUT /ordenes/:id → actualizar orden
  async updateOrden(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const { cliente_id, id_user, fecha_orden, total_precio, estado } = req.body;

      // Puedes validar campos aquí si lo deseas (opcional)
      const updated = await this.app.updateOrden(id, {
        cliente_id,
        id_user,
        fecha_orden: fecha_orden ? new Date(fecha_orden) : undefined,
        total_precio: total_precio !== undefined ? Number(total_precio) : undefined,
        estado,
      });

      if (!updated) return res.status(404).json({ error: "Orden no encontrada." });
      return res.json({ message: "Orden actualizada correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }

  // DELETE /ordenes/:id → eliminar orden
  async deleteOrden(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

      const eliminado = await this.app.deleteOrden(id);
      if (!eliminado) return res.status(404).json({ error: "Orden no encontrada." });
      return res.json({ message: "Orden eliminada correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error en el server", details: (error as Error).message });
    }
  }
}
