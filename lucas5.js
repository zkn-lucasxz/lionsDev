//!Ex 6
//Crie um programa que verifique se
//  uma pessoa pode votar,
// considerando que ela deve ter 16 anos ou
// mais e titulo de eleitor.
  
let idade = 16

let temTitulo = true
if(idade >= 16 && temTitulo === true){
    console.log("Você pode votar!✅")
} else {
    console.log("Você nn pode votar❌. Verifique sua idade ou se possui o título.")
}