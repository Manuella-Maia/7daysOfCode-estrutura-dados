class Jogador {
  constructor(nome, pontos) {
    this.nome = nome;
    this.pontos = pontos;
  }
}

const toEqual = (a, b) => {
  return a === b;
};

class Jogo {
  constructor(ptamanhoTabela, equalFn = toEqual) {
    this.lista = new Array(ptamanhoTabela).fill(null);
    this.tamanhoTabela = ptamanhoTabela;
    this.qdtElementosInseridos = 0;
    this.equalFn = equalFn;
  }

  funcaoHas(chave) {
    //dois casos (numero e string)
    if (typeof chave === "string") {
      //caso a chave for string
      let index = 0;

      for (let i = 0; i < chave.length; i++) {
        index += chave.charCodeAt(i);
      }

      return index % this.tamanhoTabela;
    } else {
      //caso a chave for do tipo number
      return chave % this.tamanhoTabela;
    }
  }

  adicionar_jogador(chave, valor) {
    if (!chave) {
      throw new Error("A chave deve ser do tipo string ou number");
    }

    if (this.estaCheia()) {
      //true se a lista está cheia e false se tem espaço
      throw new Error("A lista/tabela já está cheia");
    }

    let indexChave = this.funcaoHas(chave);

    if (valor === undefined) {
      valor = new Jogador(chave, 0);
    } else {
      valor = new Jogador(chave, valor);
    }

    //3 casos, 2 de colisão e um simples/linear
    //1 - a posição já esta sendo ocupada por mais de um elemento
    //2 - a posição já esta sendo ocupada por um elemento
    //3 - a posição esta vazia

    if (Array.isArray(this.lista[indexChave])) {
      //caso 1
      this.lista[indexChave].push({ chave, valor });
    } else if (this.lista[indexChave] != null) {
      //caso 2
      this.lista[indexChave] = [this.lista[indexChave], { chave, valor }];
    } else {
      this.lista[indexChave] = { chave, valor };
    }

    this.qdtElementosInseridos++;
  }

  atualizar_pontuacao(chave, novaPontuacao) {
    if (!chave) {
      throw new Error("A chave deve ser do tipo string ou number");
    }

    let indexChave = this.funcaoHas(chave);
    let statusAtualizacao;

    if (Array.isArray(this.lista[indexChave])) {
      let jogadorEncontrado = this.lista[indexChave].find(
        (obj) => obj.chave === chave,
      );
      jogadorEncontrado.valor.pontos = novaPontuacao;
      statusAtualizacao = jogadorEncontrado.valor.pontos;
    } else if (this.lista[indexChave].chave === chave) {
      //caso 2
      this.lista[indexChave].valor.pontos = novaPontuacao;
      statusAtualizacao = this.lista[indexChave].valor.pontos;
    } else {
      return undefined;
    }

    return statusAtualizacao;
  }

  remover_jogador(chave) {
    if (!chave) {
      throw new Error("A chave deve ser do tipo string ou number");
    }

    let indexChave = this.funcaoHas(chave);
    let statusRemocao;

    if (Array.isArray(this.lista[indexChave])) {
      let jogadorEncontrado = this.lista[indexChave].find(
        (element) => element.chave === chave,
      );
      let listaAtualizadaRemocao = this.lista[indexChave].filter(
        (element) => element.chave !== chave,
      );
      this.lista[indexChave] = listaAtualizadaRemocao;
      statusRemocao = jogadorEncontrado;
    } else if (this.lista[indexChave].chave === chave) {
      //caso 2
      statusRemocao = this.lista[indexChave].valor;
      delete this.lista[indexChave];
      this.lista[indexChave] = null;
    } else {
      return undefined;
    }

    this.qdtElementosInseridos--;

    return statusRemocao;
  }

  listar_pontuacao() {
    if (this.qdtElementosInseridos == 0) {
      return "A lista está vazia";
    }
    // obj representa a estrtura {chave, valor}
    // método flat e mapflat -> trata um array dentro de outro array, passando os elementos para o mesmo nivel do array priincipal

    const listaFiltrada = this.lista.filter((obj) => obj !== null);

    const listaPolida = listaFiltrada.flatMap((obj) => {
      if (Array.isArray(obj)) {
        return obj.map((item) => ({
          nome: item.valor.nome,
          pontos: item.valor.pontos,
        }));
      } else {
        return {
          nome: obj.valor.nome,
          pontos: obj.valor.pontos,
        };
      }
    });

    const listaDecrescente = listaPolida.sort((a, b) => {
      return b.pontos - a.pontos;
    });

    return listaDecrescente;
  }

  obter_vencedor() {
    if (this.qdtElementosInseridos == 0) {
      return "A lista está vazia";
    }

    const listaJogadores = this.listar_pontuacao();
    return listaJogadores[0];
  }

  estaCheia() {
    return this.tamanhoTabela - this.qdtElementosInseridos == 0;
  }
}

const jogo = new Jogo(10);

jogo.adicionar_jogador("GiMoeller");
jogo.adicionar_jogador("SoccerChamp23");
jogo.adicionar_jogador("MusicManiac");
jogo.adicionar_jogador("FitnessFanatic");
jogo.adicionar_jogador("StarGazer92");
jogo.adicionar_jogador("BookWorm1985");

jogo.atualizar_pontuacao("GiMoeller", 20);
jogo.atualizar_pontuacao("StarGazer92", 10);

console.log(jogo.listar_pontuacao());

jogo.remover_jogador("FitnessFanatic");

console.log(jogo.listar_pontuacao());

console.log(jogo.obter_vencedor());
