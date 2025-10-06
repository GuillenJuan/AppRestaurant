import express, { Request, Response } from 'express';
import userRoutes  from '../routes/UserRoutes';
import cors from "cors";
import path from "path"; //HTML
import clienteRoutes from "../routes/ClienteRoutes";
import ordenRoutes from "../routes/OrdenRoutes";
import ordenItemRoutes from "../routes/OrdenItemRoutes";
import menuItemRoutes from "../routes/MenuItemRoutes";



//Aqui gestionaremsos las rutas 
class App{
    private app: express.Application;

    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
        
    }

    private middlewares(): void {
        this.app.use(cors());
        this.app.use(express.json());

        //  Servir la carpeta 'public' como archivos estáticos
        this.app.use(express.static(path.join(__dirname, "../../../public")));
    }
    
    private routes(): void {

        // Ruta base para servir index.html si no es una ruta de API
        this.app.get("/", (req: Request, res: Response) => {
        res.sendFile(path.join(__dirname, "../../../public/index.html"));
        });
        
        this.app.use("/api/", userRoutes);
        this.app.use("/api", clienteRoutes);
        this.app.use("/api", ordenRoutes);
        this.app.use("/api", ordenItemRoutes);
        this.app.use("/api", menuItemRoutes);

            
        }
        
        // Aquí puedes agregar más rutas
    
     getApp(){
        return this.app;
    }
}
export default new App().getApp();
