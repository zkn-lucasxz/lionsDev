const prompt = require('prompt-sync')()

let usuarioSalvo = "admin";
let senhaSalva = "1234";

let usuarioDigitado = prompt("Digite seu usuário:");
let senhaDigitada = prompt("Digite sua senha:");

if (usuarioDigitado === usuarioSalvo && senhaDigitada === senhaSalva) {
    console.log("Login realizado com sucesso");
} else {
    console.log("Usuário ou senha incorretos");
}

