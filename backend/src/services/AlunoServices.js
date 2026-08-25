const database = require('../database')

module.exports = {

    // Pesquisa todos os Alunos
    searchAlunos:() => {
        return new Promise(
            (accepted, rejected) => {
             database.query("SELECT * FROM aluno",(error, result) => {
                if (error){
                    rejected(error)
                    return 
                }
                accepted(result)
             })   
            }
        )
    },

    //Pesquisar ALunos por Cursos

    getAlunosByCurso:(codigo) => {
        return new Promise((accepted, rejected) => {
            database.query(
                `SELECT 
                aluno.id,
                aluno.nome,
                aluno.telefone,
                aluno.dt_nascimento,
                aluno.endereco,
                turma.nome AS nome_turma,
                turma.descricao AS descricao_turma
             FROM aluno
             INNER JOIN turma ON aluno.fk_turma = turma.id
             WHERE aluno.fk_turma = ?`,
             [codigo]
             ,(error, result) => {
                    if (error){
                        rejected(error)
                        return
                    }
                    accepted(result) 
                }
            )

        })
    },

     //Método para buscar aluno por id
    getAlunoById:(codigo) =>{
        return new Promise((accepted, rejected) => {
            database.query(
                `SELECT * FROM aluno WHERE id = ?`, [codigo],(error, result) => {
                    if (error){
                        rejected(error)
                        return
                    }
                    accepted(result) 
                }
            )
        })
    },

        //Método para cadastrar aluno

        createAluno:(nome, telefone, dt_nascimento, endereco, ) => {
            return new Promise((accepted , rejected) =>{
                database.query(
                    `INSERT INTO aluno(nome,telefone,dt_nascimento,endereco) VALUES 
                    (?, ?, ?, ?)`,[nome, telefone, dt_nascimento, endereco], 
                    (error, result) =>{
                        if (error){
                            rejected(error)
                            return
                        }
                        accepted(result)  
                    })
                }
             )
         },
        
         //Método para Atualizar aluno
         updateAluno:(id, nome, telefone, dt_nascimento, endereco) =>{
                return new Promise((accepted, rejected) =>{
                    database.query(
                        `UPDATE aluno SET  nome = ?, telefone = ?, dt_nascimento = ?, endereco = ? WHERE id = ?`,[nome, telefone, dt_nascimento, endereco, id],
                        (error, result) =>{
                            if (error){
                                rejected(error)
                            }
                                accepted(result)
                        }
                    )
                 })
            },
            //Método para Deletar aluno
            deleteAluno:(id) =>{
                return new Promise((accepted, rejected) =>{
                    database.query(`DELETE FROM aluno WHERE id = ?`,[id], (error, result) =>{
                        if(error){
                            rejected(error)
                        }
                            accepted(result)
                    }
                )
                })
            }


        
}