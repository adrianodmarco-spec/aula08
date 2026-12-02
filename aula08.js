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

class contaBancária {
    depositar(conta, 50);
    sacar(conta, 300);  
    sacar(conta, 30);
    console.log(conta.saldo);

}

// questão 3

const aluno = { nome: "Bia", notas: [8, 7, 9] };
function calcularMedia(aluno) {
let soma = 0;
for (const nota of aluno.notas) {
soma = soma + nota;
}
return soma / aluno.notas.length;
}
console.log(aluno.nome + ": " + calcularMedia(aluno));

































