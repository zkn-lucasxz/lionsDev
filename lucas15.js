const readline =
require('readline').createInterface({
    input: process.stdin,
   output: process.stdout
}) 
readline.question('Qual tabuada vc quer saber? ', (numeroDigitado) => {
    let numero = Number(numeroDigitado)
    console.log(" Tabuada do " + numero )

for(let i = 0; i <= 10; i++){
    let resultado = numero * i
    console.log(numero + "x" + i + "=" + resultado)
} readline.close()
})