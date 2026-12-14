fetch('http://localhost:3000/cartas')
    .then(resposta => resposta.json())
    .then(dados => console.log(dados));
