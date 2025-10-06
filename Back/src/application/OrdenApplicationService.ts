import {Orden} from '../domain/Orden';
import {OrdenPort} from '../domain/OrdenPort';
// Servicio de aplicaciom de ordenes 
export class OrdenApplicationService {
    private port: OrdenPort;
    constructor(port: OrdenPort) {
        this.port = port;
    }
async createOrden(orden: Omit<Orden, "id">): Promise<number> {
    return await this.port.createOrden(orden);
}
// Crear orden ( sind ID porque lo genera la BD
async getOrdenById(id: number): Promise<Orden | null> {
    return await this.port.getOrdenById(id);
}
async getAllOrdenes(): Promise<Orden[]> {
    return await this.port.getAllOrdenes();
}
async updateOrden(id: number, orden: Partial<Orden>): Promise<boolean> {
    return await this.port.updateOrden(id, orden);
}
async deleteOrden(id: number): Promise<boolean> {
    return await this.port.deleteOrden(id);
}
}