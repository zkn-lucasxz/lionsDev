const prompt = require('prompt-sync')();

let numero = Number(prompt("Digite um número:"));

if (numero % 5 === 0) {
    console.log(`O número ${numero} é divisível por 5.`);
} else {
    console.log(`O número ${numero} não é divisível por 5.`);
}

