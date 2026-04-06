const prompt = require('prompt-sync')();

let listaDeProdutos = [];

for (let i = 0; i < 3; i++) {
    let nome = prompt("Digite o nome do produto: ");
    let preco = prompt("Digite o preço: ");
    let quantidade = prompt("Digite a quantidade: ");

    let produto = {
        nome: nome,
        preco: parseFloat(preco),
        quantidade: parseInt(quantidade)
    };

    listaDeProdutos.push(produto);
}

console.log("--- LISTA DE PRODUTOS ---");

for (let i = 0; i < listaDeProdutos.length; i++) {
    let p = listaDeProdutos[i];
    console.log("Produto: " + p.nome + " | Preço: R$" + p.preco + " | Estoque: " + p.quantidade);
}
