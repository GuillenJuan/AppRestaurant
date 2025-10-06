import "./infraestructura/config/environment-vars";
import app from './infraestructura/web/app';
import { ServerBootstrap } from './infraestructura/boostrap/server.boostrap';
import { connect } from "http2";
import { connectDB } from "./infraestructura/config/data-base";

const server= new ServerBootstrap(app);

(async () => {
  try {
    await connectDB();
    const instances = [server.init()];
    await Promise.all(instances);
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
} 
)();
