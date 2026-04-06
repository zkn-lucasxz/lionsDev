const prompt = require('prompt-sync')();

let tarefas = [];

for (let i = 0; i < 5; i++) {
    let tarefa = prompt("Digite a tarefa " + (i + 1) + ": ");
    tarefas.push(tarefa);
}

console.log("--- MINHAS TAREFAS DO DIA ---");

for (let i = 0; i < tarefas.length; i++) {
    console.log((i + 1) + ". " + tarefas[i]);
}
