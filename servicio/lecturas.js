import ModeloFactory from "../modelo/DAO/lecturasFactory.js";
import Lectura from "../modelo/Lecturas.js";
import { TIPOS_SENSOR } from "../modelo/constant/index.js";

class Servicio{
    #modelo = null
    #TEMPERATURA_MAX_PERMITIDA = 35
    #HUMEDAD_MIN_PERMITIDA = 20
    #CO2_MAX_PERMITIDA = 1000


    constructor(){
        this.#modelo = ModeloFactory.get()
    }

    guardarLectura = async (lectura) =>{
        const nuevaLectura = new Lectura(lectura)
        nuevaLectura.validar()

        const alerta = await this.#analizarAlerta(nuevaLectura)
        nuevaLectura.alerta = alerta

        const lecturas = await this.#modelo.listar()
        const sensorPresente = lecturas.filter(l => l.id == nuevaLectura.id).length
        if(!sensorPresente){
            await this.#modelo.guardar(nuevaLectura.get())
        }else{
            await this.#modelo.actualizar(nuevaLectura.id, nuevaLectura.get())
        }

        return nuevaLectura
    }

    #analizarAlerta = (lectura) => {
        let alerta = null
        const tipoSensor = lectura.tipo

        switch(tipoSensor){
            case TIPOS_SENSOR.TEMPERATURA:
                if(lectura.valor > this.#TEMPERATURA_MAX_PERMITIDA){
                    alerta = "TEMPERATURA alta"
                }
                break
            case TIPOS_SENSOR.HUMEDAD:
                if(lectura.valor < this.#HUMEDAD_MIN_PERMITIDA){
                    alerta = "HUMEDAD baja"
                }
                break
            case TIPOS_SENSOR.CO2:
                if(lectura.valor > this.#CO2_MAX_PERMITIDA){
                    alerta = "CO2 alto"
                }                
                break
            default:
                alerta = null
                break
        }
        return alerta
    }

    listarSensores = async () =>{
        const sensores = await this.#modelo.listar()
        return sensores
    }

}

export default Servicio