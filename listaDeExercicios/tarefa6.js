const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Você gosta de café? ', (resposta) => {
  if (resposta == "sim") {
    console.log("Que bom! Eu também adoro o aroma de um café fresquinho.");
  } else if (resposta == "nao") {
    console.log("Sem problemas, cada um tem seu gosto! Talvez um chá?");
  } else {
    console.log("Não entendi sua resposta, mas tudo bem!");
  }

  rl.close();
});

