// Verifique SE o número é par ou impar
// true
// console.log("Número par")
const number = 10
const parOuImpar = number % 2

if(parOuImpar === 0){
    console.log("Número par")
} else{
    console.log("Número impar")
}


// Faça um programa que verifique se um aluno está aprovado.
//Ele será aprovado se a nota for maior ou igual
//a 6 e a frequencia for maior ou igual a 75%.

let nota = 8
let frequencia = 75

if(nota >= 6 && frequencia >= 75) {
    console.log("Aluno Aprovado!🎉")
} else {console.log("Aluno Reprovado.❌")
}