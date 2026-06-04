class ModeloMemoria{
    #notas

    constructor(){
        const notasEjemplo = [
            { id: 1, nombre: 'x0', materia: 'y0', nota: 7 },
            { id: 2, nombre: 'x0', materia: 'y0', nota: 4 },
            { id: 3, nombre: 'x0', materia: 'y1', nota: 9 },
            { id: 4, nombre: 'x0', materia: 'y1', nota: 2 },
            { id: 5, nombre: 'x0', materia: 'y2', nota: 10 },
            { id: 6, nombre: 'x0', materia: 'y2', nota: 5 },
            { id: 7, nombre: 'x0', materia: 'y3', nota: 8 },
            { id: 8, nombre: 'x0', materia: 'y3', nota: 1 },
            { id: 9, nombre: 'x0', materia: 'y4', nota: 6 },
            { id: 10, nombre: 'x0', materia: 'y4', nota: 3 },
            { id: 11, nombre: 'x1', materia: 'y0', nota: 5 },
            { id: 12, nombre: 'x1', materia: 'y0', nota: 8 },
            { id: 13, nombre: 'x1', materia: 'y1', nota: 10 },
            { id: 14, nombre: 'x1', materia: 'y1', nota: 4 },
            { id: 15, nombre: 'x1', materia: 'y2', nota: 7 },
            { id: 16, nombre: 'x1', materia: 'y2', nota: 0 },
            { id: 17, nombre: 'x1', materia: 'y3', nota: 9 },
            { id: 18, nombre: 'x1', materia: 'y3', nota: 6 },
            { id: 19, nombre: 'x1', materia: 'y4', nota: 2 },
            { id: 20, nombre: 'x1', materia: 'y4', nota: 5 },
            { id: 21, nombre: 'x2', materia: 'y0', nota: 9 },
            { id: 22, nombre: 'x2', materia: 'y0', nota: 7 },
            { id: 23, nombre: 'x2', materia: 'y1', nota: 1 },
            { id: 24, nombre: 'x2', materia: 'y1', nota: 8 },
            { id: 25, nombre: 'x2', materia: 'y2', nota: 4 },
            { id: 26, nombre: 'x2', materia: 'y2', nota: 10 },
            { id: 27, nombre: 'x2', materia: 'y3', nota: 6 },
            { id: 28, nombre: 'x2', materia: 'y3', nota: 3 },
            { id: 29, nombre: 'x2', materia: 'y4', nota: 8 },
            { id: 30, nombre: 'x2', materia: 'y4', nota: 5 }
        ];
        this.#notas = notasEjemplo
    }

    #siguienteId = () => {
        const id = String(parseInt(this.#notas[this.#notas.length - 1]?.id || 0) + 1)
        return id
    }
    guardar = (nota) => {
        nota.id = this.#siguienteId()
        this.#notas.push(nota)
        return nota
    }

    listar = async (materia, nombre) => {
        if(materia && nombre){
            const notas = await this.#notas.filter(n => n.materia === materia && n.nombre === nombre)
            return notas
        }else if(materia){
            const notas = await this.#notas.filter(n => n.materia === materia)
            return notas
        }else{
            return this.#notas
        }
    }
}

export default ModeloMemoria