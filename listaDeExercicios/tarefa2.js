const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual o seu nome? ', (nome) => {
    rl.question('Qual a sua idade ', (idade) =>{
        rl.question('Vc tem CNH? (sim/nao): ', (temCNH) => {


            console.log("\n--- Resumo ---")
            console.log("nome: " + nome)
            console.log("idade: " + idade)
            if (temCNH == "sim") {
                console.log("Status: Vc possui habilitação.")       
            } else {
                console.log("Status: Vc n possui habilitação.")
            }
            rl.close()
        })
    })
})