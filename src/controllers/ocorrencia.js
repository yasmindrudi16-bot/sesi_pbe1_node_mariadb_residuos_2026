const con = require('../db')

// CADASTRAR UMA OCORRÊNCIA
const cadastrar = (req, res) => {
    const { usuarioId, local, tipoResiduo, nivelRisco, data, status } = req.body

    try {
        const sql = `
            INSERT INTO ocorrencia 
            (usuarioId, local, tipoResiduo, nivelRisco, data, status) 
            VALUES (?, ?, ?, ?, ?, ?);
        `

        con.query(
            sql,
            [usuarioId, local, tipoResiduo, nivelRisco, data, status],
            (err, results) => {
                if (err) {
                    console.error(err)

                    res.status(500).json({
                        error: 'Erro ao cadastrar ocorrência'
                    })
                } else {
                    const novaOcorrencia = req.body

                    novaOcorrencia.id = results.insertId

                    res.status(201).json({
                        message: 'Ocorrência cadastrada com sucesso',
                        ocorrencia: novaOcorrencia
                    })
                }
            }
        )

    } catch (error) {
        console.error(error)

        res.status(400).json({
            error: 'Erro ao cadastrar ocorrência',
            details: 'Informe { usuarioId, local, tipoResiduo, nivelRisco, data, status }'
        })
    }
}


// LISTAR TODAS AS OCORRÊNCIAS
const listar = (req, res) => {

    const sql = 'SELECT * FROM ocorrencia;'

    con.query(sql, (err, results) => {

        if (err) {
            console.error(err)

            res.status(500).json({
                error: 'Erro ao buscar ocorrências'
            })

        } else {
            res.json(results)
        }

    })
}


// ALTERAR UMA OCORRÊNCIA
const alterar = (req, res) => {

    const id = Number(req.params.id)

    const chaves = Object.keys(req.body)

    let campos = ''

    const colunas = []

    chaves.forEach((chave) => {

        campos += `${chave} = ?,`

        colunas.push(req.body[chave])

    })

    // Remove a última vírgula
    campos = campos.slice(0, -1)

    colunas.push(id)

    const sql = `
        UPDATE ocorrencia 
        SET ${campos} 
        WHERE id = ?;
    `

    con.query(sql, colunas, (err, results) => {

        if (err) {

            console.error(err)

            res.status(500).json({
                erro: 'Erro ao alterar ocorrência',
                msg: err.sqlMessage
            })

        } else {

            if (results.affectedRows == 1) {

                res.json("Ocorrência alterada com sucesso")

            } else {

                res.status(404).json({
                    msg: "Nenhuma ocorrência foi alterada",
                    erro: results
                })

            }

        }

    })
}


// EXCLUIR UMA OCORRÊNCIA
const excluir = (req, res) => {

    const id = Number(req.params.id)

    const sql = `
        DELETE FROM ocorrencia 
        WHERE id = ?;
    `

    con.query(sql, [id], (err, results) => {

        if (err) {

            console.error(err)

            res.status(500).json({
                erro: 'Erro ao excluir ocorrência',
                msg: err.sqlMessage
            })

        } else {

            if (results.affectedRows == 1) {

                res.json("Ocorrência excluída com sucesso")

            } else {

                res.status(404).json({
                    msg: "Nenhuma ocorrência encontrada",
                    erro: results
                })

            }

        }

    })
}


// RESUMO DAS OCORRÊNCIAS
const resumo = (req, res) => {

    // Quantidade de ocorrências por nível de risco
    const sql1 = `
        SELECT nivelRisco, COUNT(*) AS quantidade
        FROM ocorrencia
        GROUP BY nivelRisco;
    `

    // Todas as ocorrências
    const sql2 = `
        SELECT * FROM ocorrencia;
    `

    con.query(sql1, (err, results) => {

        if (err) {

            console.error(err)

            res.status(500).json({
                error: 'Erro ao buscar resumo das ocorrências'
            })

        } else {

            const resposta = {}

            resposta.quantidadePorRisco = results

            con.query(sql2, (err, results) => {

                if (err) {

                    console.error(err)

                    res.status(500).json({
                        error: 'Erro ao buscar ocorrências'
                    })

                } else {

                    resposta.ocorrencias = results

                    res.json(resposta)

                }

            })

        }

    })

}


module.exports = {
    cadastrar,
    listar,
    alterar,
    excluir,
    resumo
}