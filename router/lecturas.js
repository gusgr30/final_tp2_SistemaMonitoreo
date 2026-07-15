import express from 'express'
import Controlador from '../controlador/lecturas.js'

class Router {
    #router = null
    #controlador = null

    constructor(){
        this.#router = express.Router()
        this.#controlador = new Controlador()
    }

    config(){
        const router = this.#router

        router.post('/lecturas', this.#controlador.guardarLectura)

        router.get('/sensores', this.#controlador.listarSensores)

        return router
    }
}

export default Router