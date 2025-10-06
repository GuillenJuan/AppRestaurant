import {parse} from "path";
import {ClienteApplicationService} from "../../application/ClienteApplicationService";
import {Cliente} from "../../domain/Cliente";
import e, {Request, Response} from "express";

export class ClienteController {
    private app: ClienteApplicationService;

    constructor(app: ClienteApplicationService) {
        this.app = app;
    }

    async createCliente(req: Request, res: Response): Promise<Response> {
        const { nombre, email, telefono } = req.body;
        try {
            
          const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/;
          if (!nameRegex.test(nombre.trim())) 
          return res.status(400).json({ error: "Formato de nombre invalido." });

          if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
          return res.status(400).json({ error: "Formato de email invalido." });

          if (!/^\d{10}$/.test(telefono))
          return res.status(400).json({ 
            error: "Formato de numero de telefono invalido." }); 
        
          const cliente: Omit<Cliente, "id"> = {nombre, email, telefono };
          const clienteId = await this.app.createCliente(cliente);
          res
            .status(201)
            .json({ id: clienteId, message: "Cliente regitrado correctamente." });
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
async getClienteById(req:Request, res: Response):Promise<Response>{
    try{
        const id = parseInt(req.params.id);
        if (isNaN(id))
            return res.status(400).json({ error: "El Id debe ser un numero o id invalido" });
        const cliente = await this.app.getClienteById(id);
        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado." });
        return res.status(200).json(cliente);
    }catch(error){
        if (error instanceof Error) {
            return res
              .status(500)
              .json({ error: "Error en el server", details: error.message });
          }
          return res.status(500).json({ error: "Error en el server" });
    }
}
async getClienteByEmail(req:Request, res: Response):Promise<Response>{
    try{
        const { email } = req.params;
        if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,}$/.test(email))
          return res.status(400).json({ error: "Correo electronico no valido." });
        //Validacion de email exitosa procedemos a buscar el usuario
        const cliente = await this.app.getClienteByEmail(email);
        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado." });
        return res.status(200).json(cliente);
    }catch(error){
        if (error instanceof Error) {
            return res
              .status(500)
              .json({ error: "Error en el server", details: error.message });
          }
          return res.status(500).json({ error: "Error en el server" });
    }
}
async getAllClientes(req:Request, res: Response):Promise<Response>{
    try{
        const clientes = await this.app.getAllClientes();
        return res.status(200).json(clientes);
    }catch(error){
        return res.status(500).json({ error: "Error al obtener los clientes." });
    }
}

async updateCliente(req: Request, res: Response): Promise<Response> {
  try {
    // 🔢 Validamos que el ID venga en formato numérico
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "El ID debe ser un número válido." });
    }

    // 🧼 Extraemos los campos y validamos si vienen con formato correcto
    const { nombre, email, telefono } = req.body;

    if (nombre && !/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre.trim())) {
      return res.status(400).json({ error: "El nombre solo debe contener letras y espacios." });
    }

    if (email && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email.trim())) {
      return res.status(400).json({ error: "Formato de email inválido." });
    }

    if (telefono && !/^\d{10}$/.test(telefono)) {
      return res.status(400).json({ error: "Formato de número de teléfono inválido." });
    }

    //  Llamamos al servicio de aplicación para actualizar el cliente
    const updated = await this.app.updateCliente(id, { nombre, email, telefono });

    //  Si no existe ese cliente
    if (!updated) {
      return res.status(404).json({ error: "Cliente no encontrado." });
    }

    //  Si todo va bien, devolvemos mensaje de éxito
    return res.status(200).json({ message: "Cliente actualizado correctamente." });

  } catch (error) {
    // Si hay error inesperado en servidor
    if (error instanceof Error) {
      return res.status(500).json({ error: "Error en el servidor", details: error.message });
    }
    return res.status(500).json({ error: "Error en el servidor" });
  }
}
}
