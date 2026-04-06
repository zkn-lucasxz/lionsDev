//! Ex 5
// Um produto pode ser comprado se estiver disponível em
// estoque e o cliente tiver saldo suficiente

let estoqueDisponivel = true 
let precoProduto = 100
let saldoCliente = 110

if(estoqueDisponivel && saldoCliente >= precoProduto){
    console.log("Compra realizada com sucesso!✅")
} else{
    console.log("Compra negada, verifique seu saldo ou o estoque.❌")
}