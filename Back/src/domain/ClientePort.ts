import { Cliente } from "./Cliente";


export interface ClientePort {
  createCliente(cliente: Omit<Cliente, "id">): Promise<number>;
  getClienteById(id: number): Promise<Cliente | null>;
  getClienteByEmail(email: string): Promise<Cliente | null>;
  getAllClientes(): Promise<Cliente[]>;
  updateCliente(id: number, cliente: Partial<Cliente>): Promise<boolean>;
  
}
