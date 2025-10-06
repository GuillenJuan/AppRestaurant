import { Repository } from "typeorm";
import { Cliente as ClienteDomain } from "../../domain/Cliente";
import { Cliente as ClienteEntity } from "../entities/Cliente";
import { ClientePort } from "../../domain/ClientePort";
import { AppDataSource } from "../config/data-base";
import { ALL } from "dns";

// Esta clase se conecta con la base de datos usando TypeORM
export class ClienteAdapter implements ClientePort {
  private clienteRepository: Repository<ClienteEntity>;

  constructor() {
    this.clienteRepository = AppDataSource.getRepository(ClienteEntity);
  }
  private toDomain(cliente: ClienteEntity): ClienteDomain {
      return {
        id: cliente.cliente_id,
        nombre: cliente.cliente_nombre,
        email: cliente.cliente_email,
        telefono: cliente.cliente_telefono,
    
        };
    }
  
    private toEntity(cliente: Omit<ClienteDomain, "id">): ClienteEntity {
      const clienteEntity = new ClienteEntity();
      clienteEntity.cliente_nombre = cliente.nombre;
      clienteEntity.cliente_email = cliente.email;
      clienteEntity.cliente_telefono = cliente.telefono;
      return clienteEntity;
    }
  // Crea un nuevo cliente en la base de datos
  async createCliente(cliente: Omit<ClienteDomain, "id">): Promise<number> {
    
    try{
        const newCliente = this.toEntity(cliente);
        const savedCliente = await this.clienteRepository.save(newCliente);
        return savedCliente.cliente_id;
    }catch (error) {
        console.error("Error creando cliente:", error);
        throw new Error("Error creando cliente.");
    }
    
  }

  // Busca un cliente por ID
  async getClienteById(id: number): Promise<ClienteDomain | null> {
    try{
      const cliente = await this.clienteRepository.findOne({where:{ cliente_id: id }}); 
      return cliente ? this.toDomain(cliente) : null;
    }catch (error) {
      console.error("Error al obtener el cliente por ID.", error);
      throw new Error("Error al obtener el cliente por ID.");
    }
    
  }

  // Trae todos los clientes
  async getAllClientes(): Promise<ClienteDomain[]> {
   try{
    const clientes = await this.clienteRepository.find();
    return clientes.map(this.toDomain);
   }catch (error) {
    console.error("Error al obtener todos los clientes.", error);
    throw new Error("Error al obtener todos los clientes.");
   }
  }
  async getClienteByEmail(email: string): Promise<ClienteDomain | null> {
    try{
      const cliente = await this.clienteRepository.findOne({where:{ cliente_email: email }}); 
      return cliente ? this.toDomain(cliente) : null;
    }catch (error) {
      console.error("Error al obtener el cliente por email.", error);
      throw new Error("Error al obtener el cliente por email.");
    }
  }

  // Actualiza un cliente 
  async updateCliente(id: number, cliente: Partial<ClienteDomain>): Promise<boolean> {
   try{
    const existingCliente = await this.clienteRepository.findOne({where: {cliente_id: id}});
    if (!existingCliente) {
      throw new Error('Cliente no encontrado');
    }
    Object.assign(existingCliente, {
      cliente_nombre: cliente.nombre ?? existingCliente.cliente_nombre,
      cliente_email: cliente.email ?? existingCliente.cliente_email,
      cliente_telefono: cliente.telefono ?? existingCliente.cliente_telefono
    });
    await this.clienteRepository.save(existingCliente);
    return true;
   }catch (error) {
    console.error("Error al actualizar el cliente.", error);
    throw new Error("Error al actualizar el cliente.");
   }

  }

 
}