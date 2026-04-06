const prompt = require('prompt-sync')();

let notas = [8.5, 7.0, 9.2, 5.5, 6.0, 10.0, 4.5, 8.0, 7.5, 6.5];

let soma = 0;
for(let nota of notas) { 
    soma += nota; 
}
let media = soma / notas.length;
console.log(media.toFixed(2));

let maior = Math.max(...notas);
let menor = Math.min(...notas);
console.log("maior: " + maior);
console.log("menor: " + menor);

let acimaMedia = notas.filter(n => n > media).length;
console.log(acimaMedia);

notas.push(8.8);
for(let n of notas) {
    console.log(n);
}

let reprovados = notas.filter(n => n < 8.0).length;