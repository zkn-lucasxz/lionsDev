const prompt = require('prompt-sync')();

let saldo = 1000;

console.log("--- CAIXA ELETRÔNICO ---");
console.log("Seu saldo atual é: R$" + saldo);

let valorSaque = prompt("Quanto você deseja sacar? ");
valorSaque = parseFloat(valorSaque);

if (valorSaque > 0 && valorSaque <= saldo) {
    saldo = saldo - valorSaque;
    console.log("Saque de R$" + valorSaque + " realizado com sucesso!");
    console.log("Novo saldo: R$" + saldo);
} else if (valorSaque > saldo) {
    console.log("Erro: Saldo insuficiente.");
} else {
    console.log("Erro: Valor de saque inválido.");
}
