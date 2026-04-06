const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Qual a sua idade? ', (entrada) => {
 
  const idade = Number(entrada);


  if (idade >= 18) {
    console.log("Você é maior de idade. Acesso liberado!");
  } else {
    console.log("Você é menor de idade. Acesso restrito.");
  }

  rl.close();
});
