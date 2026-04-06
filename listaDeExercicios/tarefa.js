console.log("Qual o seu nome?")

process.stdin.on('data', function(data) {
    var nome = data.toString()

    console.log("Qual a sua idade?")
     process.stdin.on('data', function(data2) {
        var idade = data2.toString()

    
        console.log("Ola " + nome)
        console.log("Voce tem " + idade)
        process.exit()
     })
})