// EXERCICIO 3:
// 1. Crie duas variaveis:
//    - estaChovendo com valor false
//    - estaNublado com valor true
// 2. Crie uma variavel chamada levarGuardaChuva que será true quando:
//    - estiver chovendo (estaChovendo === true)
//    OU
//    - estiver nublado (estaNublado === true)
// 3. Mostre o resultado no console com console.log(levarGuardaChuva).

let estaChovendo = false
let estaNublado = true
let levarGuardaChuva = estaChovendo === true 
levarGuardaChuva = estaNublado === true
console.log(levarGuardaChuva)




const saldoEmConta = 101

const valorDoProduto = 101

if(saldoEmConta >= valorDoProduto){
    console.log("Vc consegue comprar")
} else{
    console.log("Saldo Insuficiente")
}




// Criem um programa que receba um número e diga
// SE ele é positivo ou negativo


let numero = 1
if(numero > 0){
    console.log("O número é positivo")
} else if(numero < 0){
    console.log("O número é negativo")
} 

let number = -1
if(number > 0){
    console.log("O número é positivo")
} else if(number < 0){
    console.log("O número é negativo")
}

