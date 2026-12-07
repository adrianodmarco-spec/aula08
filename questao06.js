class Usuario {
    #senha;

    constructor(login, senha) {
        this.login = login;
        this.#senha = senha;
    }

    confereSenha(senha) {
        return this.#senha === senha;
    }

    trocarSenha(senhaAtual, novaSenha) {
        if (this.confereSenha(senhaAtual)) {
            this.#senha = novaSenha;
            return true;
        } else {
            console.log("Senha incorreta");
            return false;
        }
    }
}

const usuario = new Usuario("joao", "abc123");

usuario.trocarSenha("abc123", "hackeado");

console.log(usuario.confereSenha("abc123"));
console.log(usuario.confereSenha("hackeado"));
