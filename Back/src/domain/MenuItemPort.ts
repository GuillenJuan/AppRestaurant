import { MenuItem } from "./MenuItem";

export interface MenuItemPort {
  createMenuItem(item: Omit<MenuItem, "id">): Promise<number>;
  getMenuItemById(id: number): Promise<MenuItem | null>;
  getAllMenuItems(): Promise<MenuItem[]>;
  updateMenuItem(id: number, item: Partial<MenuItem>): Promise<boolean>;
  deleteMenuItem(id: number): Promise<boolean>;
}
