import { Router } from "express";
import { UserAdapter } from "../adapter/UserAdapter";
import { UserApplicationService } from "../../application/UserApplicationService";
import { UserController } from "../../infraestructura/controller/UserController";
import { authenticateToken  } from "../web/authMiddleware";

const router = Router();

const userAdapter = new UserAdapter();
const userAppService = new UserApplicationService(userAdapter);
const userController = new UserController(userAppService);

//Definir las rutas con manejo de errores
router.post("/login", async (req, res) => {
  
    await userController.login(req, res);
  });

router.post("/users", async (req, res) => {
  try {
    await userController.createUser(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al crear el usuario",
      error,
    });
  }
});
router.get("/users",authenticateToken, async (req, res) => {
  try {
    await userController.getAllUsers(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener los usuarios",
      error,
    });
  }
});

router.get("/users/:id", async (req, res) => {
  try {
    await userController.getUserById(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener el usuario",
      error,
    });
  }
});
router.get("/users/:email",authenticateToken, async (req, res) => {
  try {
    await userController.getUserByEmail(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al obtener el usuario por email",
      error,
    });
  }
});
router.put("/users/:id", async (req, res) => {
  try {
    await userController.updateUser(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al actualizar el usuario",
      error,
    });
  }
});
router.delete("/users-de/:id",authenticateToken, async (req, res) => {
  try {
    await userController.deleteUser(req, res);
  } catch (error) {
    res.status(400).json({
      message: "Error al eliminar el usuario",
      error,
    });
  }
});

export default router;
