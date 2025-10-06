import { Router } from "express";
import { OrdenController } from "../controller/OrdenController";
import { OrdenApplicationService } from '../../application/OrdenApplicationService';
import { OrdenAdapter } from "../adapter/OrdenAdapter";
import { authenticateToken } from "../web/authMiddleware";
//Creamos el router de Express
const router = Router();

// Instanciamos el adapter (conexión a la BD)
const ordenAdapter = new OrdenAdapter();
// 2. Instanciamos el application service (lógica principal)
const ordenAppService = new OrdenApplicationService(ordenAdapter);
// 3. Creamos el controlador de orden, pasándole el service
const ordenController = new OrdenController(ordenAppService);   

// 5. Definimos las rutas, conectando cada endpoint HTTP con un método del controlador

// Crear una orden
router.post("/ordenes",authenticateToken,async (req, res) =>{
try{
    await ordenController.createOrden(req, res);    
} catch (error) {
    res.status(400).json({
        message: "Error al crear la orden",
        error,
    });
    }
});
// Traer TODAS las ordenes
router.get("/ordenes", authenticateToken,async (req, res) => {
    try {
        await ordenController.getAllOrdenes(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al obtener las ordenes",
            error,
        });
    }
});
// Traer una orden por su id
router.get("/ordenes/:id",authenticateToken,async (req, res) =>{
    try {
     await  ordenController.getOrdenById(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al obtener la orden",
            error,
        });
    }
});

// Actualizar una orden por su id
router.put("/ordenes/:id",authenticateToken,async (req, res) => {
    try {
        await ordenController.updateOrden(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al actualizar la orden",
            error,
        });
    }
});

// Eliminar una orden por su id
router.delete("/ordenes/:id",authenticateToken,async (req, res) =>{
    try {
        await ordenController.deleteOrden(req, res);
    } catch (error) {
        res.status(400).json({
            message: "Error al eliminar la orden",
            error,
        });
    }   
}); 
// 6. Exportamos el router para usarlo en app.ts
export default router;
