import ModeloMemoria from "./lecturasMemoria.js"
import config from "../../config.js"

class Factory {
    static get(){
        const tipo = config.MODO_PERSISTENCIA
        switch(tipo){
            case "MEM":
                console.log("Persistencia en memoria")
                return new ModeloMemoria()
            
            default:
                console.log("Persistencia en memoria - default -")
                return new ModeloMemoria()
        }
    }   
}

export default Factory