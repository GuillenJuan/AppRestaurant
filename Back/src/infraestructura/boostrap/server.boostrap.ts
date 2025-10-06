import http from "http";
import express from "express";

export class ServerBootstrap {
  // Declaramos atributos
  private app!: express.Application;

  constructor(app: express.Application) {
    // Asignamos la instancia de express a la propiedad app
    this.app = app;
  }
  init():Promise<boolean> {
    return new Promise((resolve, reject) => {
    const server = http.createServer(this.app);
    const PORT = process.env.PORT || 4000;

    console.log("Iniciando el servidor...");
    
      server.listen(PORT)  
      .on("listening", () => {
        console.log(`Servidor iniciado en http://localhost:${PORT}`);
        resolve(true);
      })
      .on("error", (err) => {
        console.error(`Error starting server on port ${err}`);
        reject(false);  
      })
    });
  }
}
