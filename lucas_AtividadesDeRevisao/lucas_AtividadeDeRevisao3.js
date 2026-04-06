let vetor = [27, 10, 3, 0, 20, 5, 6, 3];
vetor.push(13);

let pares = [];
let impares = [];

for (let num of vetor) {
    if (num % 2 === 0) {
        pares.push(num);
    } else {
        impares.push(num);
    }
}

console.log(pares);
console.log(impares);