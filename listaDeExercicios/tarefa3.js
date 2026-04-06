const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Qual o seu nome? ', (nomeInformado) => {
  rl.question('Qual a sua idade? ', (idadeInformada) => {
    rl.question('Você possui CNH? (sim/nao): ', (cnhInformada) => {

      
      const usuario = {
        nome: nomeInformado,
        idade: idadeInformada,
        cnh: cnhInformada
      };

      
      console.log("\n--- Dados do Usuário ---");
      console.log("Nome do Usuário: " + usuario.nome);
      console.log("Idade Registrada: " + usuario.idade + " anos");
      console.log("Possui Habilitação: " + usuario.cnh);

      rl.close();
    });
  });
});