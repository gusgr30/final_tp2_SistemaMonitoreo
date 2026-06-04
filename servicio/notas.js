import ModeloFactory from "../modelo/DAO/notasFactory.js";
import Nota from "../modelo/Notas.js";

class Servicio{
    #modelo = null
    constructor(){
        this.#modelo = ModeloFactory.get()
    }

    ingresarNota = async (alumno) =>{
        const nuevaNota = new Nota(alumno)
        nuevaNota.validar()
        
        const notaGuardada = await this.#modelo.guardar(nuevaNota.get())
        return notaGuardada
    }

    listarNotas = async (materia) =>{
        const notas = await this.#modelo.listar(materia)
        return notas
    }

    promedioAlumno = async (materia, nombre) =>{
        const notas = await this.#modelo.listar(materia, nombre)
        const sumaNotas = notas.reduce((acc, nota) => acc + nota.nota, 0)
        const promedio = notas.length > 0 ? sumaNotas / notas.length : "Alumno sin notas en esta materia"

        return {
            nombre,
            materia,
            promedio
        }
    }
}

export default Servicio