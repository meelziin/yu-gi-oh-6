const express = require('express');
const conexao = require('./script/conexao');

const app = express();

app.get('/cartas', (req, res) => {
    conexao.query('SELECT * FROM cartas', (erro, resultados) => {
        if (erro) {
            return res.status(500).send(erro);
        }

        res.json(resultados);
    });
});

app.listen(3000, () => {
    console.log('Servidor funcionando na porta 3000!');
});
