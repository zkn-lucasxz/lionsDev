const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const listaAlunos = [];

rl.question('Nome do aluno: ', (nome) => {
  rl.question('Idade do aluno: ', (idade) => {
    rl.question('Curso do aluno: ', (curso) => {

      const aluno = {
        nome: nome,
        idade: idade,
        curso: curso
      };

      listaAlunos.push(aluno);

      console.log("\n--- Alunos Cadastrados ---");
      listaAlunos.forEach((item) => {
        console.log("Aluno: " + item.nome + " | Curso: " + item.curso);
      });

      rl.close();
    });
  });
});


