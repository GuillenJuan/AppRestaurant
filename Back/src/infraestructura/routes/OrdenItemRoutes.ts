import { Router } from "express";
import { OrdenItemController } from "../controller/OrdenItemController";
import { OrdenItemApplicationService } from "../../application/OrdenItemApplicationService";
import { OrdenItemAdapter } from "../adapter/OrdenItemAdapter";
import { authenticateToken } from "../web/authMiddleware";

// 1. Instancia el adapter, el service y el controller
const ordenItemAdapter = new OrdenItemAdapter();
const ordenAppService = new OrdenItemApplicationService(ordenItemAdapter);
const ordenController = new OrdenItemController(ordenAppService);

// 2. Crea el router de Express
const router = Router();

// 3. Define las rutas de la API

// Crear ítem en una orden
router.post("/ordenitems/",authenticateToken, async(req, res) => {
    try {
        await ordenController.createOrdenItem(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al crear el ítem de orden",
            error,
        });
    }
}


);
// Traer todos los ítems de todas las órdenes
router.get("/ordenitems/all", authenticateToken, async(req, res) => {
    try {
       await  ordenController.getAllOrdenItems(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al obtener los ítems de orden",
            error,
        });
    }
}

);
// Traer un ítem por su id
router.get("/ordenitems/:id", authenticateToken,async(req, res) =>{
    try {
        await ordenController.getOrdenItemById(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al obtener el ítem de orden",
            error,
        });
    }
} 

);
// Traer todos los ítems de UNA orden específica
router.get("/ordenitems/by-order/:orden_id",authenticateToken, async (req, res) =>{
    try {   
       await  ordenController.getOrdenItemsByOrden(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al obtener los ítems de orden",
            error,
        });
    }
} 
);
// Actualizar un ítem por su id
router.put("/ordenitems/:id", authenticateToken, async (req, res) => {
    try {
        await ordenController.updateOrdenItem(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al actualizar el ítem de orden",
            error,
        });
    }
});
// Eliminar un ítem por su id
router.delete("/ordenitems/:id", authenticateToken, async (req, res) => {
    try {
        await ordenController.deleteOrdenItem(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al eliminar el ítem de orden",
            error,
        });
    }
});
// 4. Exporta el router para que lo uses en app.ts
export default router;
