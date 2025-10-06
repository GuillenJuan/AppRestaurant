import {UserPort} from '../domain/UserPort';
import {User} from '../domain/User';
import { AuthService } from './AuthService';
import bcrypt from "bcryptjs";


export class UserApplicationService {
    private port: UserPort;
    constructor(port: UserPort) {
            this.port =port;
         
}
async login(email: string, password: string): Promise<string> {
    const existingUser = await this.port.getUserByEmail(email);
    if (!existingUser ) {
        throw new Error('Credeciales Invalidas');
    }
    const passwordMatch = await bcrypt.compare(password, existingUser.password);
    if (!passwordMatch) {
        throw new Error('Credeciales Invalidas');
    }
    const token = AuthService.generateToken({ 
        id: existingUser.id,
        email: existingUser.email
    });
    return token;
}
async createUser(user: Omit<User,"id">): Promise<number> {
    //validate user data
    const existingUser = await this.port.getUserByEmail(user.email);
    if (!existingUser) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
        return this.port.createUser(user);
    }   
    throw new Error('Ya existe un usuario con este correo electronico');
}
async getUserById(id: number): Promise<User | null> {
    return await this.port.getUserById(id);
}   
async getUserByEmail(email: string): Promise<User | null> {
    return await this.port.getUserByEmail(email);
}
async getAllUsers(): Promise<User[]> {
    return await this.port.getAllUsers();
}
async updateUser(id: number, user: Partial<User>): Promise<boolean> {
    //validate user data
    const existingUser = await this.port.getUserById(id);
    if (!existingUser) {
        throw new Error('Usuario no econtrado');
    }if (user.email) {
        const emailTaken = await this.port.getUserByEmail(user.email);
        if (emailTaken && emailTaken.id !== id) {
            throw new Error('Ya existe un usuario con este correo electronico');
        }
    }
    
   // Si viene una nueva contraseña, la hasheamos
    if (user.password) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
    }

    return await this.port.updateUser(id, user);
}
async deleteUser(id: number): Promise<boolean> {
    const existingUser = await this.port.getUserById(id);
    if (!existingUser) {
        throw new Error('User not found');
    }
    return await this.port.deleteUser(id);
}
}
