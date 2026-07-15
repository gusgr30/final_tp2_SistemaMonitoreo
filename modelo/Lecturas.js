import Joi from "joi";
import {TIPOS_SENSOR} from "./constant/index.js"

class Lecturas{

    constructor({id, tipo, valor, timestamp}){
        this.id = id
        this.tipo = tipo.toUpperCase()
        this.valor = valor
        this.timestamp = timestamp
        this.alerta = null
    }

    get(){
        return {
            id: this.id,
            tipo: this.tipo,
            valor: this.valor,
            timestamp: this.timestamp
        }
    }

    validar(){
        const schema = Joi.object({
            id: Joi.string().alphanum().length(8).required(),
            tipo: Joi.string()
                .uppercase() 
                .valid(...Object.values(TIPOS_SENSOR))    
                .required(),
            valor: Joi.number().required(),
            timestamp: Joi.string().required()
        })

        const { error } = schema.validate({
            id: this.id,
            tipo: this.tipo,
            valor: this.valor,
            timestamp: this.timestamp
        })
        if(error) throw new Error(error)
    }
}

export default Lecturas