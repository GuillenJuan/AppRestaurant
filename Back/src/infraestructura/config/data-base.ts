import { DataSource, Or } from "typeorm";
import { User } from "../entities/User";
import { Cliente as ClienteEntity } from "../entities/Cliente";
import dotenv from "dotenv";
import { OrdenEntity } from '../entities/Orden';
import { OrdenItemEntity } from "../entities/OrdenItem";
import { MenuItemEntity } from "../entities/MenuItem";

dotenv.config();
export const AppDataSource = new DataSource ({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    schema: process.env.DB_SCHEMA,
    synchronize: true,
    logging: true,
    entities: [User,ClienteEntity,OrdenEntity,OrdenItemEntity, MenuItemEntity]
    
});

export const connectDB = async () => {
    try {
        await AppDataSource.initialize();
        console.log("Database connection established successfully.");
    } catch (error) {
        console.error("Error connecting to the database:", error);
        process.exit(1);
    }
}; 