const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})


let alunos = [];

function menu() {
    console.log("\n--- MENU ---");
    console.log("1. Cadastrar Aluno");
    console.log("2. Listar Alunos");
    console.log("3. Sair")
    readline.question("Escolha: ", (opcao) => {

        if (opcao === "1") {
            readline.question("Nome: ", (nome) => {
                readline.question("Idade: ", (idade) => {
                    readline.question("Curso: ", (curso) => {
                        alunos.push({ nome, idade, curso });
                        console.log("Cadastrado!");
                        menu();
                    });
                });
            });
        } else if (opcao === "2") {
            console.log("\nLista de Alunos:");
            console.table(alunos); 
            menu();
        } else if (opcao === "3") {
            readline.close();
        } else {
            console.log("Opção inválida.");
            menu();
        }
    });
}

menu();