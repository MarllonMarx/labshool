const { response } = require("express");
const AlunoServices = require("../services/AlunoServices");
const TurmaServices = require("../services/TurmaServices");

module.exports = {

readyAlunos: async (request, response, next) => {

    try {

        let json = { error: "", result: [] }

        let alunos = await AlunoServices.searchAlunos()

        for(let i in alunos){
            json.result.push({
                id: alunos[i].id,
                nome: alunos[i].nome,
                telefone: alunos[i].telefone,
                dt_nascimento: alunos[i].dt_nascimento,
                endereco: alunos[i].endereco,
            })
        }

        if(json.result.length == 0){
            return response.status(200).json({
                message: "Nenhuma instância de alunos cadastrada"
            })
        }

        return response.status(200).json(json)

    } catch (error) {

        next(error)

    }
},
        readyAlunoById: async (request, response) => {

        let json = { error: "", result: {} }

        let id = request.params.codigo

        let aluno = await AlunoServices.getAlunoById(id)

        response.header("Access-Control-Allow-Origin", "*")

        if(aluno.length == 0){
        json.error = "Aluno não encontrado!"
            response.status(400).json(json)
        }else{
        json.result = {
            id: aluno[0].id,
            nome: aluno[0].nome,
            telefone: aluno[0].telefone,
            dt_nascimento: aluno[0].dt_nascimento,
            endereco: aluno[0].endereco,
        }
        response.status(200).json(json)
    }
},

    readyAlunosByCurso:async (request, response) => {
        let json ={error: "", result:[]}

        let id = request.params.codigo

        let alunos = await AlunoServices.getAlunosByCurso(id)

        for(let i in alunos){
        json.result.push({
            id: alunos[i].id,
            nome: alunos[i].nome,
            telefone: alunos[i].telefone,
            dt_nascimento: alunos[i].dt_nascimento,
            endereco: alunos[i].endereco,

            turma: {
                nome: alunos[i].nome_turma,
                descricao: alunos[i].descricao_turma,
            }
            })
        }
        response.header("Access-Control-Allow-Origin", "*")
       
        if(json.result.length == 0){
            response.status(200).json({
                message: "Nenhuma instância de alunos cadastrado nessa Turma"
            })
        }else{
            response.status(200).json(json)
        }
    },

    createAluno:async (request, response) => {

        let json ={error: "", result:{}}

        let nome = request.body.nome
        let telefone = request.body.telefone
        let data = request.body.data
        let endereco = request.body.endereco
       

        if(nome && telefone && data && endereco ){

            let aluno = await AlunoServices.createAluno(
            nome,
            telefone,
            data,
            endereco
        )
    
            json.result ={
                id: aluno.insertId,
                nome,
                telefone,
                data,
                endereco
                
            }

                response.header("Access-Control-Allow-Origin", "*")
                response.status(201).json(json)
             

         }else{
            json.error = "Incomplete Fields!"
            response.header("Access-Control-Allow-Origin", "*")
            response.status(400).json(json)

        }

        
    },

    updateAluno: async (request, response) => {
        let json = {error:"", result:{}}

        let id = request.params.codigo
        let nome = request.body.nome
        let telefone = request.body.telefone
        let data = request.body.data
        let endereco = request.body.endereco

        if(id) {

            let aluno = await AlunoServices.getAlunoById(id)

                if(aluno.length == 0 ) {
                    json.error = "Aluno não encontrado!"
                    response.header("Access-Control-Allow-Origin", "*")
                    response.status(400).json(json)
                }else{

                    await AlunoServices.updateAluno(id, nome, telefone, data, endereco)
                    json.result = {id, nome, telefone, data, endereco}}

                    response.header("Access-Control-Allow-Origin", "*")
                    response.status(200).json(json)
                    
             }else{

            json.error = "Error ID!"
            response.header("Access-Control-Allow-Origin", "*")
            response.status(400).json(json)
        }

       
    },

    deleteAluno: async (request, response) => {

        let json = {error:"", result:""}

        let id = request.params.codigo
        

        if(id) {

            let aluno = await AlunoServices.getAlunoById(id)

            if(aluno.length == 0) {
                json.error = "Aluno não encontrado!"
                response.header("Access-Control-Allow-Origin", "*")
                response.status(400).json(json) 
            }else{

                await AlunoServices.deleteAluno(id)
                await TurmaServices.DelAlunos(aluno[0].fk_turma)
                json.result = `Aluno deleted successfully! ID:${id}`
                response.header("Access-Control-Allow-Origin", "*")
                response.status(200).json(json)
            }
        
            
        }else{

            json.error = "Error ID!"
            response.header("Access-Control-Allow-Origin", "*")
            response.json(json)
        }

        
    },




    
}