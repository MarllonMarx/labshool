const { response } = require("express");
const TurmaServices = require("../services/TurmaServices");
const AlunoServices = require("../services/AlunoServices");

module.exports = {
    readyTurmas: async (request, response) => {
        let json = { error: "", result: [] }

        let turmas = await TurmaServices.searchTurmas()

        for (let i in turmas) {
            json.result.push({
                id: turmas[i].id,
                nome: turmas[i].nome,
            

            })
        }
        response.header("Access-Control-Allow-Origin", "*")
        response.json(json)
    },


    readyTurmasById : async (request, response)=>{

        let json = {error: "", result: []}

        let id = request.params.codigo
        let turma = await TurmaServices.searchTurmaById(id)

        response.header("Access-Control-Allow-Origin", "*")

         if(turma.length == 0){
            json.error = "Turma não encontrada!"
            response.status(400).json(json)
         }else{
            json.result = {
                id: turma[0].id,
                nome: turma[0].nome,
                descricao: turma[0].descricao,
                quantidadedealunos: turma[0].quantidadedealunos    
            }
            response.status(200).json(json)
         }

    },


    readyTurmacomAlunos: async (request, response) => {
    let json = { error: "", result: {} }
    let id = request.params.codigo

    response.header("Access-Control-Allow-Origin", "*")

    try {
        let turma = await TurmaServices.searchTurmaById(id)

        if (turma.length === 0) {
            json.error = "Turma não encontrada!"
            return response.status(404).json(json)
        }

        let alunos = await AlunoServices.getAlunosByCurso(id)

        json.result = {
            id: turma[0].id,
            nome: turma[0].nome,
            descricao: turma[0].descricao,
            quantidade_alunos: turma[0].quantidade_alunos,
            alunos: alunos.map(aluno => ({
                id: aluno.id,
                nome: aluno.nome,
                telefone: aluno.telefone,
                dt_nascimento: aluno.dt_nascimento,
                endereco: aluno.endereco,
            }))
        }

        response.status(200).json(json)

    } catch (error) {
        json.error = error.message
        response.status(500).json(json)
    }
},

    createTurma: async (request, response) => {

        let json = { error: "", result: {} }

        let nome = request.body.nome
    

        if (nome ) {

            let turma = await TurmaServices.createTurma(nome)
         
            json.result = {
                id: turma.insertId,
                nome,
                
            
            }
        } else {
            json.error = "Incomplete Fields!"
        }

        response.header("Access-Control-Allow-Origin", "*")
        response.status(201).json(json)

    },

    updateTurma: async (request, response) => {
        let json = { error: "", result: {} }

        let id = request.params.codigo
        let nome = request.body.nome
       

        if (id) {
            await TurmaServices.updateTurma(id, nome)

            json.result = { id, nome }
        } else {
            json.error = "Error ID!"
        }

        response.header("Access-Control-Allow-Origin", "*")
        response.json(json)
    },

    deleteTurma: async (request, response) => {

        let json = { error: "", result: "" }

        let id = request.params.codigo

        if (id) {
            await TurmaServices.deleteTurma(id)
            json.result = `turma deleted successfully! ID:${id}`
        } else {
            json.error = "Error ID!"
        }

        response.header("Access-Control-Allow-Origin", "*")
        response.json(json)
    }






}
