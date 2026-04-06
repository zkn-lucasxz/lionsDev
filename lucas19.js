const prompt = require('prompt-sync')();

const codigoProduto = prompt("Digite o código do salgadinho (A1, B2 ou C3): ");

switch (codigoProduto) {
    case "A1":
        console.log("Você escolheu: Batata Chips");
        break;
    case "B2":
        console.log("Você escolheu: Amendoim");
        break;
    case "C3":
        console.log("Você escolheu: Biscoito de Chocolate");
        break;
    default:
        console.log("Código inválido. Tente novamente.");
}
