import { Router } from "express";
import { ClienteController } from "../controller/ClienteController";
import { ClienteApplicationService } from "../../application/ClienteApplicationService";
import { ClienteAdapter } from "../adapter/ClienteAdapter";
import { authenticateToken  } from "../web/authMiddleware";

// Creamos el router de express
const router = Router();

// Instanciamos el adapter y el servicio de aplicación
const clienteAdapter = new ClienteAdapter();
const clienteAppService = new ClienteApplicationService(clienteAdapter);
const clienteController = new ClienteController(clienteAppService);

// Crear cliente
router.post("/clientes", authenticateToken ,async (req, res) => {
        try{
            await clienteController.createCliente(req, res);
        }catch(error){
            res.status(400).json({
                message: "Error al crear el cliente",
                error,
            });
        }
    });
// Obtener todos los clientes
router.get("/clientes/all", async (req, res) => {
  try {
    await clienteController.getAllClientes(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener los clientes",
      error,
    });
  }
});

// Obtener cliente por ID
router.get("/clientes/:id",authenticateToken,async (req, res) => {
  try {
    await clienteController.getClienteById(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener el cliente por id",
      error,
    });
  }
});
// Actualizar cliente por ID
router.put("/upclientes/:id",authenticateToken,async (req, res) => {
  try {
    await clienteController.updateCliente(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al actualizar el cliente",
      error,
    });
  }
});
// Exportamos el router para usarlo en app.ts
export default router;
