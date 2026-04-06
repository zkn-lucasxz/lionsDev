const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const listaNumeros = [10, 25, 40, 55, 70];

rl.question('Digite um número para buscar na lista: ', (entrada) => {
  const numeroBusca = Number(entrada);

  if (listaNumeros.includes(numeroBusca)) {
    console.log("Sucesso! O número " + numeroBusca + " está presente na lista.");
  } else {
    console.log("O número " + numeroBusca + " não foi encontrado.");
  }

  rl.close();
});
