const prompt = require('prompt-sync')();

let contatos = [];

for (let i = 0; i < 3; i++) {
    console.log("--- Cadastro do Contato " + (i + 1) + " ---");
    let nome = prompt("Nome: ");
    let telefone = prompt("Telefone: ");
    let cidade = prompt("Cidade: ");

    contatos.push({ nome, telefone, cidade });
}

console.log("\n--- AGENDA DE CONTATOS ---");
for (let i = 0; i < contatos.length; i++) {
    let c = contatos[i];
    console.log("Nome: " + c.nome + " | Tel: " + c.telefone + " | Cidade: " + c.cidade);
}
