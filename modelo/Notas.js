import Joi from "joi";

class Notas{

    constructor({id, nombre, materia, nota}){
        this.id = id
        this.nombre = nombre
        this.materia = materia
        this.nota = nota
    }

    get(){
        return {
            id: this.id,
            nombre: this.nombre,
            materia: this.materia,
            nota: +this.nota
        }
    }

    validar(){
        const schema = Joi.object({
            nombre: Joi.string().required(),
            materia: Joi.string().required(),
            nota: Joi.number().min(0).max(10).required()
        })

        const { error } = schema.validate({
            nombre: this.nombre,
            materia: this.materia,
            nota: this.nota
        })
        if(error) throw new Error(error)
    }
}

export default Notas