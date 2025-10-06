import { Repository } from "typeorm";
import { Orden as OrdenDomain } from "../../domain/Orden";
import { OrdenEntity } from "../entities/Orden";
import { OrdenPort } from "../../domain/OrdenPort";
import { AppDataSource } from "../config/data-base";
import { object } from "joi";

// Adapter = clase que conecta la lógica con la base de datos
export class OrdenAdapter implements OrdenPort {
  private ordenRepository: Repository<OrdenEntity>;

  constructor() {
    this.ordenRepository = AppDataSource.getRepository(OrdenEntity);
  }

  // Convierte de Entity (DB) a Domain (app)
  private toDomain(orden: OrdenEntity): OrdenDomain {
    return {
      id: orden.orden_id,
      cliente_id: orden.cliente_id,
      id_user: orden.id_user,
      fecha_orden: orden.fecha_orden,
      total_precio: Number(orden.total_precio),
      estado: orden.estado,
    };
  }

  // Convierte de Domain a Entity
  private toEntity(orden: Omit<OrdenDomain, "id">): OrdenEntity {
    const ordenEntity = new OrdenEntity();
    ordenEntity.cliente_id = orden.cliente_id;
    ordenEntity.id_user = orden.id_user;
    ordenEntity.fecha_orden = orden.fecha_orden;
    ordenEntity.total_precio = orden.total_precio;
    ordenEntity.estado = orden.estado;
    return ordenEntity;
  }

  // CRUD
  async createOrden(orden: Omit<OrdenDomain, "id">): Promise<number> {
    try {
      const newOrden = this.toEntity(orden);
      const savedOrden = await this.ordenRepository.save(newOrden);
      return savedOrden.orden_id;
    } catch (error) {
      console.error("Error al crear la orden:", error);
      throw new Error("Error al crear la orden");
    }
  }

  async getOrdenById(id: number): Promise<OrdenDomain | null> {
    try {
      const orden = await this.ordenRepository.findOne({ where: { orden_id: id } });
      return orden ? this.toDomain(orden) : null;
    } catch (error) {
      console.error("Error al obtener la orden por ID:", error);
      throw new Error("Error al obtener la orden por ID");
    }
  }

  async getAllOrdenes(): Promise<OrdenDomain[]> {
    try {
      const ordenes = await this.ordenRepository.find();
      return ordenes.map(this.toDomain);
    } catch (error) {
      console.error("Error al obtener todas las ordenes:", error);
      throw new Error("Error al obtener todas las ordenes");
    }
  }

  async updateOrden(id: number, orden: Partial<OrdenDomain>): Promise<boolean> {
    try {
      const existingOrden = await this.ordenRepository.findOne({ where: { orden_id: id } });
      if (!existingOrden) {
        throw new Error('Orden no encontrada');
      }
      Object.assign(existingOrden, {
        cliente_id: orden.cliente_id ?? existingOrden.cliente_id,
        id_user: orden.id_user ?? existingOrden.id_user,
        fecha_orden: orden.fecha_orden ?? existingOrden.fecha_orden,
        total_precio: orden.total_precio ?? existingOrden.total_precio,
        estado: orden.estado ?? existingOrden.estado,
      });
      await this.ordenRepository.save(existingOrden);
      return true;
    } catch (error) {
      console.error("Error al actualizar la orden:", error);
      throw new Error("Error al actualizar la orden");
    }
  }

  async deleteOrden(id: number): Promise<boolean> {
    try {
      const existingOrden = await this.ordenRepository.findOne({ where: { orden_id: id } });
      if (!existingOrden) {
        throw new Error('Orden no encontrada');
      }
      Object.assign(existingOrden, {
        estado: "deleted"
      })
      await this.ordenRepository.save(existingOrden);
      return true;
    } catch (error) {
      console.error("Error al eliminar la orden:", error);
      throw new Error("Error al eliminar la orden");
    }
  }
}
