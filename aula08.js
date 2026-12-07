const conta = { titular: "Rafa", saldo: 100 };
function depositar(conta, valor) {
conta.saldo = conta.saldo + valor;
}
function sacar(conta, valor) {
if (valor <= conta.saldo) {
conta.saldo = conta.saldo - valor;
} else {
console.log("Saldo insuficiente");
}
}




































