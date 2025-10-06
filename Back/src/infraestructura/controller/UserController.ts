import { parse } from "path";
import { UserApplicationService } from "../../application/UserApplicationService";
import { User } from "../../domain/User";
import e, { Request, Response } from "express";

export class UserController {
  private app: UserApplicationService;

  constructor(app: UserApplicationService) {
    this.app = app;
  }
  async login(req: Request, res: Response): Promise<string | Response> {
   try {
      const { email, password } = req.body;
      if (!email || !password)
        return res.status(400).json({ error: "Credenciales no validas_2" });
      
      //Validacion de email
      if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
        return res.status(400).json({ error: "Correo electrónico no válido" });

      // Validación de contraseña
      if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password))
        return res.status(400).json({
          error:
            "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número",
        });
        
      const token = await this.app.login(email, password);
      return res.status(200).json({ token });
    
    } catch (error) {
    
      return res.status(401).json({ error: "Credenciales no validas_1" });
    
    }
  }
    
  async createUser(req: Request, res: Response): Promise<Response> {
    const { name, email, password } = req.body;
    try {
      //Validaciones con regex
      const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/; // Se requiere incluir mas exclusiones
      if (!nameRegex.test(name.trim()))
        return res.status(400).json({ error: "Invalid name format." });

      if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
        return res.status(400).json({ error: "Invalid email format." });

      if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password))
        return res.status(400).json({
          error:
            "Password must be at least 8 characters long and contain letters and numbers.",
        });
      const status = 1;
      const user: Omit<User, "id"> = { name, email, password, status };
      const userId = await this.app.createUser(user);
      res
        .status(201)
        .json({ id: userId, message: "Usuario regitrado correctamente." });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          error: "Error en el server",
          details: error.message,
        });
      }
      
    }
    return res.status(500).json({ error: "Error en el server" });
  }
  async getUserById(req: Request, res: Response):Promise<Response> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id))
        return res
          .status(400)
          .json({ error: "El Id debe ser un numero o id invalido" });
      const user = await this.app.getUserById(id);
      if (!user) return res.status(404).json({ error: "User not found." });
      return res.status(200).json(user);
    } catch (error) {
      if (error instanceof Error) {
        return res
          .status(500)
          .json({ error: "Error en el server", details: error.message });
      }
      return res.status(500).json({ error: "Error en el server" });
    }
  }
  async getUserByEmail(req: Request, res: Response):Promise<Response> {
    try {
      const { email } = req.params;
      if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,}$/.test(email))
        return res.status(400).json({ error: "Correo electronico no valido." });
      //Validacion de email exitosa procedemos a buscar el usuario
      const user = await this.app.getUserByEmail(email);
      if (!user) return res.status(404).json({ error: "User not found." });
      return res.status(200).json(user);
    } catch (error) {
      if (error instanceof Error) {
        return res
          .status(500)
          .json({ error: "Error en el server", details: error.message });
      }
      return res.status(500).json({ error: "Error en el server" });
    }
  }
  async getAllUsers(req: Request, res: Response):Promise<Response> {
    try {
      const users = await this.app.getAllUsers();
      return res.status(200).json(users);
    } catch (error) {
      return res.status(500).json({
        error: "Error al obtener los usuarios",
      });
    }
  }
  async deleteUser(req: Request, res: Response) :Promise<Response>{
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id))
        return res
          .status(400)
          .json({ error: "El Id debe ser un numero o id invalido" });

      const deleted = await this.app.deleteUser(id);
      if (!deleted) {
        return res.status(404).json({ error: "Usuario no encontrado " });
      }
      return res
        .status(200)
        .json({ message: "Usuario eliminado correctamente." });
    } catch (error) {
      return res.status(500).json({ error: "Error al dar de naja" });
      return res.status(500).json({ error: "Error en el server" });
    }
  }
async updateUser(req: Request, res: Response):Promise<Response> {
  try {
    const id = parseInt(req.params.id);
      if (isNaN(id))
      return res
        .status(400)
        .json({ error: "El Id debe ser un numero o id invalido" });

    let { name, email, password, status } = req.body;

    // Validaciones antes de actualizar
    if (name && !/^[a-zA-Z\s]+$/.test(name.trim())) 
      return res
    .status(400)
    .json({ 
      error:
       " El nombre debe tener al menos 3 caracteres y solo contenet letras " });

    if (email && !/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,}$/.test(email.trim()))
      return res.status(400).json({ error: "Invalid email format." });

    if (password && !/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password.trim()))
      return res.status(400).json({
        error:
          "La contraseña debe tener al menos 6 caracteres y contener letras y números.",
      });
    status ='1'; 
        
    const updated = await this.app.updateUser(id, {
       name, 
       email, 
       password, 
      status,
      });
    if (!updated) 
      return res
      .status(404)
      .json({ error: "Usuario no encontrado" });
      return res
        .status(200) 
        .json({ message: "Usuario actualizado correctamente." });
  } catch (error) { 
    if (error instanceof Error) {
      return res
        .status(500)
        .json({ error: "Error en el server", details: error.message });    
    }
    return res.status(500).json({ error: "Error en el server" });
    } 
  }
}
