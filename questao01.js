//* "não me dê a resposta, mas me diga como devo fazer essa questão: 'código'"

class Produto {
    constructor(nome, preco){ // criar um constructor é um método de receber informações
        this.nome = nome // ao criar a propriedade, o valor vai receber pelo constructor
        this.preco = preco
    }
}

const p1 = new Produto ("Teclado", 150)
const p2 = new Produto ("Mouse", 80)
const p3 = new Produto ("Monitor", 900)

console.log(p1.nome, p2.nome, p3.nome)








































