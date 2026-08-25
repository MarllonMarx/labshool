
const database = require('../database')


module.exports ={


    // Pesquisa todas as Turmas
    searchTurmas:() => {
        return new Promise(
            (accepted, rejected) => {
             database.query("SELECT * FROM turma",(error, result) => {
                if (error){
                    rejected(error)
                    return 
                }
                accepted(result)
             })   
            }
        )
    },

    // Método para pesquisar a Turma pelo ID
        searchTurmaById:(codigo) => {
            return new Promise((accepted, rejected) => {
                database.query(`SELECT * FROM turma WHERE id = ?`,[codigo] ,(error,result) => {
                    if (error){
                        rejected(error)
                        return 
                    }
                    accepted(result)
                }
                )
            })
        },
   

    // Método para criar Turma
    createTurma:(nome, descricao, quantidadealunos) => {
        return new Promise ((accepted, rejected) => {
            database.query(`INSERT INTO turma(nome)  VALUES (?)`,[nome],
            (error, result) =>{
                if (error){
                    rejected(error)
                    return
                }
                accepted(result) 
            })
        })
    },

    // Método para atualizar Turma
    updateTurma:(id,nome, descricao, quantidadealunos) => {
        return new Promise ((accepted, rejected) => {
            database.query(`UPDATE turma SET nome = ? WHERE id = ? `,[nome, id],(error, result) =>{
                if (error){
                    rejected(error)
                    return
                }
                    accepted(result)
            }
            )
        })
    },

    // Método para Deletar Turma
    deleteTurma:(id) =>{
        return new Promise((accepted, rejected) =>{
            database.query(`DELETE FROM turma WHERE id = ?`,[id], (error, result) =>{
                if(error){
                    rejected(error)
                    return
                }
                    accepted(result)
            }
        )
        })
    },

    //Método para adicionar quantidade de aluno a turma
    AddAlunos: (id) =>{
        return new Promise((accepted, rejected) =>{
            database.query(`UPDATE turma SET quantidade_alunos = quantidade_alunos + 1 WHERE id = ?`,[id], 
            (error, result) =>{
                if(error){
                    rejected(error)
                    return
                }
                    accepted(result)
            })
        })

    },

    //Método para diminuir quantidade de aluno a turma
    DelAlunos: (id) =>{
        return new Promise((accepted, rejected) =>{
            database.query(`UPDATE turma SET quantidade_alunos = quantidade_alunos - 1 WHERE id = ?`,[id], 
            (error, result) =>{
                if(error){
                    rejected(error)
                    return
                }
                    accepted(result)
            })
        })

    }





    

}