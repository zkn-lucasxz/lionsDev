const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite a primeira nota: ', (n1) => {
  rl.question('Digite a segunda nota: ', (n2) => {
    rl.question('Digite a terceira nota: ', (n3) => {

      const notas = [Number(n1), Number(n2), Number(n3)];
      
      let soma = 0;
      notas.forEach((nota) => {
        soma = soma + nota;
      });

      const media = soma / notas.length;

      console.log("\n--- Resultado Final ---");
      console.log("Notas digitadas: " + notas.join(" | "));
      console.log("A média é: " + media.toFixed(2));

      rl.close();
    });
  });
});
