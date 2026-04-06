const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const anoAtual = 2026; 

rl.question('Em que ano você nasceu? ', (anoNascimento) => {

 
  
  const idadeCalculada = anoAtual - Number(anoNascimento);

  console.log("\n--- Resultado do Cálculo ---");
  console.log("Estamos no ano: " + anoAtual);
  console.log("Você nasceu em: " + anoNascimento);
  console.log("Sua idade é (ou será) de: " + idadeCalculada + " anos.");

  rl.close();
});
