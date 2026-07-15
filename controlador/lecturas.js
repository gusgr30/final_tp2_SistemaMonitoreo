import Servicio from '../servicio/lecturas.js'

class Controlador{
    #servicio = null

    constructor(){
        this.#servicio = new Servicio()
    }

    guardarLectura = async (req, res) => {
        try {
            const lectura = req.body

            if(Object.keys(lectura).length === 0) {
                const error = new Error('No se pueden ingresar datos vacíos.')
                error.status = 400
                throw error                
            }
        
            const resultado = await this.#servicio.guardarLectura(lectura)
            res.json(resultado)

        } catch (error) {
            res
                .status(error.status || 500)
                .json({url: req.url, method: req.method, error: error.message})
        }
    }

    listarSensores = async (req, res) => {
        try{
            const resultado = await this.#servicio.listarSensores()
            res.json(resultado)
        }catch(error){
            res
                .status(error.status || 500)
                .json({url: req.url, method: req.method, error: error.message})
        }
    }
}

export default Controlador