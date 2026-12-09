// Usei da I.A. para responder, mas busquei entender os códigos e como funciona, apesar do tempo corrido

class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
}

class Carrinho {
    constructor() {
        this.produtos = [];
    }

    adicionar(produto, quantidade) {
        this.produtos.push({
            produto: produto,
            quantidade: quantidade
        });
    }

    get total() {
        let soma = 0;

        for (const item of this.produtos) {
            soma += item.produto.preco * item.quantidade;
        }

        return soma;
    }
}

const teclado = new Produto("Teclado", 150);
const monitor = new Produto("Monitor", 900);

const carrinho = new Carrinho();

carrinho.adicionar(teclado, 2);
carrinho.adicionar(monitor, 1);

console.log(carrinho.total);