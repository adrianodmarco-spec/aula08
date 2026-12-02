
class Aluno {
    constructor(nome, notas) {
        this.nome = nome;
        this.notas = notas;
    }

    media() {
        let total = 0;

        for (let valor of this.notas) {
            total += valor;
        }

        return total / this.notas.length;
    }
}

const estudante = new Aluno("Bia", [8, 7, 9]);

console.log(estudante.nome + ": " + estudante.media());
