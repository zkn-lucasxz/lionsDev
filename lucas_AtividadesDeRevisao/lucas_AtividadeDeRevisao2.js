const prompt = require('prompt-sync')();

let vetorInicial = [];
let vetorImpares = [];

for (let i = 0; i < 10; i++) {
    let numero = Number(prompt(`Digite o ${i + 1}º número: `));
    vetorInicial.push(numero);
}

for (let i = 0; i < vetorInicial.length; i++) {
    if (vetorInicial[i] % 2 !== 0) {
        vetorImpares.push(vetorInicial[i]);
    }
}

console.log(vetorImpares);