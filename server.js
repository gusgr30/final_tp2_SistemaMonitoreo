import config from './config.js';
import express from 'express';
import Router from './router/notas.js';

class Server {
    #routerNotas = null
    #port

    constructor(){
        this.#routerNotas = new Router().config();
        this.#port = config.PORT
    }

    start(){
        const app = express()

        app.use(express.json())
        app.use(express.urlencoded({extended: true}))

        app.use(express.static('public'))

        app.use('/api/alumnos', this.#routerNotas)

        const PORT = this.#port
        const server = app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`))
        server.on("error", error => console.log(`Error en el servidor: ${error}`))
    }
}

export default Server;