// Usei da I.A. para responder, mas busquei entender os códigos e como funciona, apesar do tempo corrido

class Ingresso {
    static totalDeIngressos = 0;

    constructor(evento) {
        this.evento = evento;

        Ingresso.totalDeIngressos++;
        this.numero = Ingresso.totalDeIngressos;
    }
}

const i1 = new Ingresso("Show");
const i2 = new Ingresso("Show");

console.log(i2.numero, Ingresso.totalDeIngressos);