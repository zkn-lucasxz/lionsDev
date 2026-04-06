const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const biblioteca = [
  { titulo: "O Hobbit", autor: "Tolkien" },
  { titulo: "1984", autor: "George Orwell" }
];

console.log("--- Cadastro de Novo Livro ---");
rl.question('Digite o título do novo livro: ', (novoTitulo) => {
  rl.question('Digite o autor do novo livro: ', (novoAutor) => {
    
    // Adicionando o novo livro ao array
    biblioteca.push({ titulo: novoTitulo, autor: novoAutor });
    console.log("\nLivro adicionado com sucesso!");

    console.log("\n--- Busca na Biblioteca ---");
    rl.question('Digite o título do livro que deseja buscar: ', (busca) => {
      const livroEncontrado = biblioteca.find(livro => livro.titulo === busca);

      if (livroEncontrado) {
        console.log("Resultado: " + livroEncontrado.titulo + " - Autor: " + livroEncontrado.autor);
      } else {
        console.log("Livro não encontrado.");
      }

      console.log("\nTodos os livros na estante:");
      biblioteca.forEach(l => console.log("- " + l.titulo + " (" + l.autor + ")"));

      rl.close();
    });
  });
});
