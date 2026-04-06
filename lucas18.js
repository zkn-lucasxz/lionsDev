const prompt = require('prompt-sync')();

const nota = parseInt(prompt("Digite a nota (0 a 100): "));
let classificacao;

switch (true) {
    case (nota >= 90 && nota <= 100):
        classificacao = "A";
        break;
    case (nota >= 80 && nota <= 89):
        classificacao = "B";
        break;
    case (nota >= 70 && nota <= 79):
        classificacao = "C";
        break;
    case (nota >= 60 && nota <= 69):
        classificacao = "D";
        break;
    case (nota >= 0 && nota <= 59):
        classificacao = "F";
        break;
    default:
        classificacao = "Nota Inválida";
}

if (classificacao === "A" || classificacao === "B" || classificacao === "C") {
    console.log(`Sua nota é ${classificacao}. Parabéns, você foi APROVADO!`);
} else if (classificacao === "Nota Inválida") {
    console.log("Não foi possível calcular o status devido a uma nota inválida.");
} else {
    console.log(`Sua nota é ${classificacao}. Você foi REPROVADO.`);
}

