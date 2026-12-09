// Usei da I.A. para responder, mas busquei entender os códigos e como funciona, apesar do tempo corrido

class TarefaService {
    #tarefas = [];
    #proximoId = 1;

    criarTarefa(titulo) {
        const tarefa = {
            id: this.#proximoId++,
            titulo: titulo,
            feita: false
        };

        this.#tarefas.push(tarefa);
        return tarefa;
    }

    concluirTarefa(id) {
        const tarefa = this.#tarefas.find((t) => t.id === id);

        if (tarefa) {
            tarefa.feita = true;
        }
    }

    listarPendentes() {
        return this.#tarefas.filter((t) => !t.feita);
    }
}

const tarefas = new TarefaService();

tarefas.criarTarefa("Estudar classes");
tarefas.criarTarefa("Fazer a atividade");

tarefas.concluirTarefa(1);

console.log(tarefas.listarPendentes());