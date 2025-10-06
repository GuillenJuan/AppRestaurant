import { Repository } from "typeorm";
import { MenuItem as MenuItemDomain } from "../../domain/MenuItem";
import { MenuItemEntity } from "../entities/MenuItem";
import { MenuItemPort } from "../../domain/MenuItemPort";
import { AppDataSource } from "../config/data-base";

// El Adapter conecta el puerto (interface) con la BD real (TypeORM)
export class MenuItemAdapter implements MenuItemPort {
  private menuItemRepository: Repository<MenuItemEntity>;

  constructor() {
    this.menuItemRepository = AppDataSource.getRepository(MenuItemEntity);
  }

  // Convierte de Entity (BD) a Domain (app)
  private toDomain(menuItem: MenuItemEntity): MenuItemDomain {
    return {
      id: menuItem.item_id,
      nombre: menuItem.item_nombre,
      precio: Number(menuItem.item_precio),
      descripcion: menuItem.item_descripcion,
      disponible: menuItem.item_disponible,
    };
  }

  // Convierte de Domain a Entity (para guardar en BD)
  private toEntity(menuItemDomain: Omit<MenuItemDomain, "id">): MenuItemEntity {
    const menuItemEntity = new MenuItemEntity();
    menuItemEntity.item_nombre = menuItemDomain.nombre;
    menuItemEntity.item_precio = menuItemDomain.precio;
    menuItemEntity.item_descripcion = menuItemDomain.descripcion;
    menuItemEntity.item_disponible = menuItemDomain.disponible;
    return menuItemEntity;
  }

  // CRUD
  async createMenuItem(item: Omit<MenuItemDomain, "id">): Promise<number> {
    try {
      const newItem = this.toEntity(item);
      const savedItem = await this.menuItemRepository.save(newItem);
      return savedItem.item_id;
    } catch (error) {
      console.error("Error al crear el item:", error);
      throw new Error("Error al crear el item");
    }
  }

  async getMenuItemById(id: number): Promise<MenuItemDomain | null> {
    try {
      const menuItem = await this.menuItemRepository.findOne({ where: { item_id: id } });
      return menuItem ? this.toDomain(menuItem) : null;
    } catch (error) {
      console.error("Error al obtener el item por ID:", error);
      throw new Error("Error al obtener el item por ID");   
    }
}

  async getAllMenuItems(): Promise<MenuItemDomain[]> {
    try {
    const menuItems = await this.menuItemRepository.find();
    return menuItems.map(this.toDomain);
    } catch (error) {
      console.error("Error al obtener todos los items:", error);
      throw new Error("Error al obtener todos los items");
    }
  }

  async updateMenuItem(id: number, menuItem: Partial<MenuItemDomain>): Promise<boolean> {
    try{
      const existingMenuItem = await this.menuItemRepository.findOne({where: {item_id: id}});
      if (!existingMenuItem) {
        throw new Error('Item no encontrado');
      }
      Object.assign(existingMenuItem, {
        item_nombre: menuItem.nombre ?? existingMenuItem.item_nombre,
        item_precio: menuItem.precio ?? existingMenuItem.item_precio,
        item_descripcion: menuItem.descripcion ?? existingMenuItem.item_descripcion,
        item_disponible: menuItem.disponible ?? existingMenuItem.item_disponible
      });
      await this.menuItemRepository.save(existingMenuItem);
      return true;
    }catch (error) {
      console.error("Error al actualizar el item.", error);
      throw new Error("Error al actualizar el item.");
    }
  }

  async deleteMenuItem(id: number): Promise<boolean> {
    const result = await this.menuItemRepository.delete(id);
    return result.affected !== 0;
  }
}
