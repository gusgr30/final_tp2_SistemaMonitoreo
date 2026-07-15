class ModeloMemoria{
    #lecturas

    constructor(){
        this.#lecturas = []
    }

    guardar = (lectura) => {
        this.#lecturas.push(lectura)
        return lectura
    }

    actualizar = (id, lectura) => {
        const indice = this.#lecturas.findIndex(l => l.id === id)
        this.#lecturas[indice] = lectura
        return lectura
    }

    listar = async () => {
        return this.#lecturas
    }
}

export default ModeloMemoria