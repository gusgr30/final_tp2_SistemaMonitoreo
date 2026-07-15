import config from './config.js';
import express from 'express';
import Router from './router/lecturas.js';

class Server {
    #routerLecturas = null
    #port

    constructor(){
        this.#routerLecturas = new Router().config();
        this.#port = config.PORT
    }

    start(){
        const app = express()

        app.use(express.json())

        app.use('/api/monitoreo', this.#routerLecturas)

        const PORT = this.#port
        const server = app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`))
        server.on("error", error => console.log(`Error en el servidor: ${error}`))
    }
}

export default Server;