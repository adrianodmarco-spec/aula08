// Usei da I.A. para responder, mas busquei entender os códigos e como funciona, apesar do tempo corrido

class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    get area() {
        return this.largura * this.altura;
    }
}

const retangulo = new Retangulo(4, 3);

console.log(retangulo.area);