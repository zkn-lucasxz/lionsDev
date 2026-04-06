const prompt = require('prompt-sync')()

let alunos = [];
function cadastrarAluno() {
    let nome = prompt("Nome:");
    let idade = Number(prompt("Idade:"));
    let curso = prompt("Curso:");
    let nota = Number(prompt("Nota:"));

    let novoAluno = { nome, idade, curso, nota };
    alunos.push(novoAluno);
    console.log("Cadastrado!");
}

function pesquisarPorNome() {
    let termo = prompt("Digite o nome para pesquisar:").toLowerCase();
    let resultados = alunos.filter(aluno => aluno.nome.toLowerCase().includes(termo));
    console.table(resultados);
}

function listarTodos() {
    if (alunos.length === 0) {
        console.log("Lista vazia.");
    } else {
        console.table(alunos);
    }
}

function excluirAluno() {
    let nomeExcluir = prompt("Nome do aluno para excluir:");
    alunos = alunos.filter(aluno => aluno.nome !== nomeExcluir);
    console.log("Processo concluído.");
}

function maiorNota() {
    if (alunos.length === 0) return;
    let maior = alunos.reduce((prev, current) => (prev.nota > current.nota) ? prev : current);
    console.log("Maior nota é de:", maior.nome, "Nota:", maior.nota);
}

function mediaNotas() {
    if (alunos.length === 0) return;
    let soma = alunos.reduce((acc, aluno) => acc + aluno.nota, 0);
    console.log("Média das notas:", (soma / alunos.length).toFixed(2));
}

let opcao;
do {
    console.log("\n1-Cadastrar | 2-Pesquisar | 3-Listar | 4-Excluir | 5-Maior Nota | 6-Média | 0-SAIR");
    opcao = prompt("Opção:");

    switch(opcao) {
        case "1": cadastrarAluno(); break;
        case "2": pesquisarPorNome(); break;
        case "3": listarTodos(); break;
        case "4": excluirAluno(); break;
        case "5": maiorNota(); break;
        case "6": mediaNotas(); break;
        case "0": console.log("Saindo..."); break;
        default: console.log("Invalido.");
    }
} while (opcao !== "0");
