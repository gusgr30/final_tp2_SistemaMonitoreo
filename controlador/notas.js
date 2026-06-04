import Servicio from '../servicio/notas.js'

class Controlador{
    #servicio = null

    constructor(){
        this.#servicio = new Servicio()
    }

    ingresarNota = async (req, res) => {
        try {
            const alumno = req.body

            if(Object.keys(alumno).length === 0) throw new Error('No se pueden ingresar datos vacios.')
        
            const resultado = await this.#servicio.ingresarNota(alumno)
            res.json(resultado)

        } catch (error) {
            res.status(500).json({url: req.url, method: req.method, error: error.message})
        }
    }

    listarNotas = async (req, res) => {
        try{
            const { materia } = req.params
            const resultado = await this.#servicio.listarNotas(materia)
            res.json(resultado)
        }catch(error){
            res.status(500).json({url: req.url, method: req.method, error: error.message})
        }
    }

    promedioAlumno = async (req, res) => {
        try{
            const { materia, nombre } = req.params
            const resultado = await this.#servicio.promedioAlumno(materia, nombre)
            res.json(resultado)
        }catch(error){
            res.status(500).json({url: req.url, method: req.method, error: error.message})
        }
    }

}

export default Controlador