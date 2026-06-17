const prompt = require('prompt-sync')();

// Nome do aluno

let nome = prompt("Digite seu nome: ");


// Matriz de notas

let notas = [

    [8, 9, 10],

    [7, 8, 9],

    [10, 9, 8]

];


// Variável para armazenar a soma

let soma = 0;


// Percorrendo a matriz

for (let linha = 0; linha < notas.length; linha++) {

    for (let coluna = 0; coluna < notas[linha].length; coluna++) {
        soma = soma + notas[linha][coluna];
    }

}

// Quantidade total de notas

let quantidade = notas.length * notas[0].length;


// Cálculo da média

let media = soma / quantidade;


// Verificação da média

if (media >= 8) {


    let codigo = [

        80, 97, 114, 97, 98, 233, 110, 115, 32,

        118, 111, 99, 234, 32, 102, 111, 105, 32,

        97, 112, 114, 111, 118, 97, 100, 111

    ];


    let mensagem = "";



    for (let i = 0; i < codigo.length; i++) {

        mensagem = mensagem + String.fromCharCode(codigo[i]);
    }



    console.log(nome + ": " + mensagem);


} else {



    console.log("Aluno reprovado");



}
