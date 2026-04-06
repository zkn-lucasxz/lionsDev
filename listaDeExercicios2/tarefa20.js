const prompt = require('prompt-sync')();

let notas = [];
let soma = 0;

for (let i = 0; i < 4; i++) {
    let nota = parseFloat(prompt("Digite a nota " + (i + 1) + ": "));
    notas.push(nota);
    soma = soma + nota;
}

let media = soma / 4;

console.log("Média final: " + media.toFixed(1));

if (media >= 7) {
    console.log("Situação: Aprovado");
} else if (media >= 5 && media < 7) {
    console.log("Situação: Recuperação");
} else {
    console.log("Situação: Reprovado");
}