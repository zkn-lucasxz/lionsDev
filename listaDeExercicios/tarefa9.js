const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite uma frase: ', (frase) => {
  const quantidade = frase.length;

  console.log("A frase digitada tem " + quantidade + " caracteres.");

  rl.close();
});
