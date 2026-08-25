const AlunoServices = require("../services/AlunoServices")
const TurmaServices = require("../services/TurmaServices")
const MatriculaServices = require("../services/MatriculaServices")

module.exports = {

    matricular: async (request, response) => {
        let json = { error: "", result: {} }

        let aluno_id = request.body.aluno_id
        let turma_id = request.body.turma_id

        if (aluno_id && turma_id) {

            let aluno = await AlunoServices.getAlunoById(aluno_id)
            let turma = await TurmaServices.searchTurmaById(turma_id)

            if (aluno.length == 0) {
                json.error = "Aluno não encontrado!"
                response.header("Access-Control-Allow-Origin", "*")
                response.status(400).json(json)
                return
            }

            if (turma.length == 0) {
                json.error = "Turma não encontrada!"
                response.header("Access-Control-Allow-Origin", "*")
                response.status(400).json(json)
                return
            }

            await MatriculaServices.matricular(aluno_id, turma_id)
            await TurmaServices.AddAlunos(turma_id)

            json.result = { message: "Aluno matriculado com sucesso!" }
            response.header("Access-Control-Allow-Origin", "*")
            response.status(200).json({ message: "Aluno matriculado com sucesso!" })

        } else {
            json.error = "Campos incompletos!"
            response.header("Access-Control-Allow-Origin", "*")
            response.status(400).json(json)
        }
    },

    desmatricular: async (request, response) => {
        let json = { error: "", result: {} }

        let aluno_id = request.body.aluno_id

        if (aluno_id) {

            let aluno = await AlunoServices.getAlunoById(aluno_id)

            if (aluno.length == 0) {
                json.error = "Aluno não encontrado!"
                response.header("Access-Control-Allow-Origin", "*")
                response.status(400).json(json)
                return
            }

            let turma_id = aluno[0].fk_turma

            await MatriculaServices.desmatricular(aluno_id)

            if (turma_id) {
                await TurmaServices.DelAlunos(turma_id)
            }

            response.header("Access-Control-Allow-Origin", "*")
            response.status(200).json({ message: "Aluno desmatriculado com sucesso!" })

        } else {
            json.error = "Error ID!"
            response.header("Access-Control-Allow-Origin", "*")
            response.status(400).json(json)
        }
    },

    listarMatriculas: async (request, response) => {
        let json = { error: "", result: [] }

        let matriculas = await MatriculaServices.listarMatriculas()

        json.result = matriculas

        response.header("Access-Control-Allow-Origin", "*")
        response.status(200).json(json)
    }
}