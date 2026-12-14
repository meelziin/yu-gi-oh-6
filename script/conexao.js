const mysql = require('mysql2');

const conexao = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'cadastro-yugi'
});

conexao.connect((erro) => {
  if (erro) {
    console.log('Erro: ', erro);
  } else {
    console.log('Conectado ao MySQL! ');
  }
});

module.exports = conexao;