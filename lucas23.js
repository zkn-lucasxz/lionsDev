const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

const numeroSecreto = Math.floor(Math.random() * 6) + 1;

const jogar = () => {
    readline.question("Digite seu palpite: ", input => {
        const palpite = parseInt(input);

        if (palpite === numeroSecreto) {
            console.log("Acertou!");
            readline.close();
        } else {
            console.log("Tente novamente.");
            jogar();
        }
    });
};

jogar();

