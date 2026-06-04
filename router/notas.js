import express from 'express'
import Controlador from '../controlador/notas.js'

class Router {
    #router = null
    #controlador = null

    constructor(){
        this.#router = express.Router()
        this.#controlador = new Controlador()
    }

    config(){
        const router = this.#router

        router.post('/entrada', this.#controlador.ingresarNota)

        router.get('/listado{/:materia}', this.#controlador.listarNotas)
        router.get('/promedio/:materia/:nombre', this.#controlador.promedioAlumno)

        return router
    }
}

export default Router