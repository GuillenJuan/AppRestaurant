// Importamos el tipo Cliente para saber como luce un cliente
import { Cliente } from "../domain/Cliente";

// Importamos el puerto (la interfaz que nos da acceso a los metodos)
import { ClientePort } from "../domain/ClientePort";

// Esta clase es el "servicio de aplicacion" que usa el puerto para ejecutar la logica del negocio
export class ClienteApplicationService {
  // Guardamos una copia del puerto que recibimos en el constructor
  private port: ClientePort;

  // Constructor: cuando creamos esta clase, le pasamos un objeto que implementa ClientePort
  constructor(port: ClientePort) {
    this.port = port;
  }

  // Metodo para crear un nuevo cliente (sin ID porque lo genera la BD)
  async createCliente(cliente: Omit<Cliente, "id">): Promise<number> {
    const existingCliente = await this.port.getClienteByEmail(cliente.email);
    if (!existingCliente) {
      return this.port.createCliente(cliente);
    }
    throw new Error("Ya existe un cliente con este correo electronico");
  }

  // Metodo para obtener un cliente por su ID
  async getClienteById(id: number): Promise<Cliente | null> {
    return this.port.getClienteById(id);
  }

  // Metodo para traer todos los clientes registrados
  async getAllClientes(): Promise<Cliente[]> {
    return this.port.getAllClientes();
  }
  async getClienteByEmail(email: string): Promise<Cliente | null> {
    return this.port.getClienteByEmail(email);
  }

  // Metodo para actualizar un cliente (puede actualizar uno o varios campos)
  async updateCliente(id: number, cliente: Partial<Cliente>): Promise<boolean> {
    const existingCliente = await this.port.getClienteById(id);
    if (!existingCliente) {
      throw new Error("Cliente no encontrado");
    }
    if (cliente.email) {
      const emailTaken = await this.port.getClienteByEmail(cliente.email);
      if (emailTaken && emailTaken.id !== id) {
        throw new Error("Ya existe un cliente con este email");
      }
    }
    return await this.port.updateCliente(id, cliente);
  }
}
