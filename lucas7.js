//! Criem uma condicional que compare dois valores de um array
//! E retorne o maior valor no console.log
//! Lmebrando para acessar valores em um array devemos usar
//! os indices nomeDoArray[0]

const numeros = [10, 20, 30, 40, 50]
if(numeros[0] > numeros[1]){
    console.log("O maior valor é:  " + numeros[0])
} else {
    console.log("O maior valor é: " + numeros[1])
}


const personagens = ['Fiona', 'Shrek', 'Mickey']

personagens.splice(1,1)

console.log(personagens)