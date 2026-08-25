const database = require('../database')

module.exports = {

    //Matricular aluno em uma turma
    matricular: (aluno_id, turma_id) => {
        return new Promise((accepted, rejected) => {
            database.query(
                `UPDATE aluno SET fk_turma = ? WHERE id = ?`,[turma_id, aluno_id],
                (error, result) => {
                    if (error) {
                        rejected(error)
                        return
                    }
                    accepted(result)
                }
            )
        })
    },

    //Desmatricular aluno (remove o vínculo com a turma)
    desmatricular: (aluno_id) => {
        return new Promise((accepted, rejected) => {
            database.query(
                `UPDATE aluno SET fk_turma = NULL WHERE id = ?`,[aluno_id],
                (error, result) => {
                    if (error) {
                        rejected(error)
                        return
                    }
                    accepted(result)
                }
            )
        })
    },

    //Listar todas as matrículas (aluno + turma)
    listarMatriculas: () => {
        return new Promise((accepted, rejected) => {
            database.query(
                `SELECT aluno.id AS id, aluno.nome AS aluno, turma.nome AS turma
                 FROM aluno
                 INNER JOIN turma ON aluno.fk_turma = turma.id`,
                (error, result) => {
                    if (error) {
                        rejected(error)
                        return
                    }
                    accepted(result)
                }
            )
        })
    }
}