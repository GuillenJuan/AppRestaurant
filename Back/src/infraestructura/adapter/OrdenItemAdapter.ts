import { Repository } from "typeorm";
import { OrdenItem as OrdenItemDomain } from "../../domain/OrdenItem";
import { OrdenItemEntity } from "../entities/OrdenItem";
import { OrdenItemPort } from "../../domain/OrdenItemPort";
import { AppDataSource } from "../config/data-base";

// El Adapter conecta el puerto (interface) con la BD real (TypeORM)
export class OrdenItemAdapter implements OrdenItemPort {
  private ordenItemRepository: Repository<OrdenItemEntity>;

  constructor() {
    this.ordenItemRepository = AppDataSource.getRepository(OrdenItemEntity);
  }

  // Convierte de Entity (DB) a Domain (lógica de app)
  private toDomain(ordenitem: OrdenItemEntity): OrdenItemDomain {
    return {
      id: ordenitem.order_item_id,
      orden_id: ordenitem.orden_id,
      item_id: ordenitem.item_id,
      cantidad: ordenitem.cantidad,
      precio_en_el_momento: Number(ordenitem.precio_en_el_momento),
    };
  }

  // Convierte de Domain a Entity
  private toEntity(ordenitem: Omit<OrdenItemDomain, "id">): OrdenItemEntity {
    const entity = new OrdenItemEntity();
    entity.orden_id = ordenitem.orden_id;
    entity.item_id = ordenitem.item_id;
    entity.cantidad = ordenitem.cantidad;
    entity.precio_en_el_momento = ordenitem.precio_en_el_momento;
    return entity;
  }

  // CRUD
  async createOrdenItem(item: Omit<OrdenItemDomain, "id">): Promise<number> {
    try {
      const newItem = this.toEntity(item);
      const savedItem = await this.ordenItemRepository.save(newItem);
      return savedItem.order_item_id;
    } catch (error) {
      console.error("Error al crear el item de la orden:", error);
      throw new Error("Error al crear el item de la orden");
    }
  }

  async getOrdenItemById(id: number): Promise<OrdenItemDomain | null> {
    try {
      const item = await this.ordenItemRepository.findOne({ where: { order_item_id: id } });
      return item ? this.toDomain(item) : null;
    } catch (error) {
      console.error("Error al obtener el item de la orden por ID:", error);
      throw new Error("Error al obtener el item de la orden por ID");
    }
  }

  async getAllOrdenItems(): Promise<OrdenItemDomain[]> {
    try {
      const ordenitems = await this.ordenItemRepository.find();
      return ordenitems.map(this.toDomain);
    } catch (error) {
      console.error("Error al obtener todos los items de la orden:", error);
      throw new Error("Error al obtener todos los items de la orden");
    }    
}

  async getOrdenItemsByOrden(orden_id: number): Promise<OrdenItemDomain[]> {
    try {
      const ordenitems = await this.ordenItemRepository.find({ where: { orden_id: orden_id } });
      return ordenitems.map(this.toDomain);
    } catch (error) {
      console.error("Error al obtener los items de la orden:", error);
      throw new Error("Error al obtener los items de la orden");
    }
  }

  async updateOrdenItem(id: number, item: Partial<OrdenItemDomain>): Promise<boolean> {
    try {
      const existingItem = await this.ordenItemRepository.findOne({ where: { order_item_id: id } });
      if (!existingItem) {
        throw new Error('Item not found');
      }
      Object.assign(existingItem,{
        orden_id: item.orden_id ?? existingItem.orden_id,
        item_id: item.item_id ?? existingItem.item_id,
        cantidad: item.cantidad ?? existingItem.cantidad,
        precio_en_el_momento: item.precio_en_el_momento ?? existingItem.precio_en_el_momento
      });
      await this.ordenItemRepository.save(existingItem);
      return true;
    } catch (error) {
      console.error("Error al actualizar el item de la orden:", error);
      throw new Error("Error al actualizar el item de la orden");
    }
  }

  async deleteOrdenItem(id: number): Promise<boolean> {
    try {
      const existingOrdenItem = await this.ordenItemRepository.findOne({ where: { order_item_id: id } });
      if (!existingOrdenItem) {
        throw new Error('Item not found');
      }
      await this.ordenItemRepository.remove(existingOrdenItem);
      return true;
    }catch (error) {
      console.error("Error al eliminar el item de la orden:", error);
      throw new Error("Error al eliminar el item de la orden");
    }
}
}
