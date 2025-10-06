import { Router } from "express";
import { MenuItemController } from "../controller/MenuItemController";
import { MenuItemApplicationService } from "../../application/MenuItemApplicationService";
import { MenuItemAdapter } from '../adapter/MenuItemAdapter';
import { authenticateToken } from "../web/authMiddleware"; // Si tienes autenticación

// Instanciar adapter, service y controller
const menuItemAdapter = new MenuItemAdapter();
const menuItemAppService = new MenuItemApplicationService(menuItemAdapter);
const menuItemController = new MenuItemController(menuItemAppService);

// Crear el router de express
const router = Router();

// Crear producto/plato
router.post("/menuitems/", authenticateToken,async (req, res) => {
  try {
    await menuItemController.createMenuItem(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al crear el producto",
      error,
    });
  }
});

// Obtener todos los productos/platos
router.get("/menuitems/all", authenticateToken, async (req, res) => {
  try {
    await menuItemController.getAllMenuItems(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener los productos",
      error,
    });
  }
});

// Obtener producto/plato por ID
router.get("/menuitems/:id", authenticateToken, async (req, res) => {
  try {
    await menuItemController.getMenuItemById(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener el producto por id",
      error,
    });
  }
});

// Actualizar producto/plato por ID
router.put("/menuitems/:id", authenticateToken, async (req, res) => {
  try {
    await menuItemController.updateMenuItem(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al actualizar el producto",
      error,
    });
  }
});

// Eliminar producto/plato por ID
router.delete("/menuitems/:id", authenticateToken, async (req, res) => {
  try {
    await menuItemController.deleteMenuItem(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al eliminar el producto",
      error,
    });
  }
});

// Exportar el router
export default router;
