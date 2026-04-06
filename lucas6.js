rl.prompt()
console.log("Digite as notas das provas")
const prova1 = []
const prova2 = []
let nota1 = ''
let nota2 = ''
rl.on('line', (input) => {

nota1 = parseFloat(imput) 
    prova1.push(nota1)


    nota2 = parseFloat(imput2) 
    prova2.push(nota2)

    const media = (prova1[0] + prova2[0]) / 2
    console.log(media)
})
