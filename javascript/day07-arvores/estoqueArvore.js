class Produto {
  constructor(id, nome, quantidade_em_estoque) {
    this.id = id;
    this.nome = nome;
    this.quantidade_em_estoque = quantidade_em_estoque;
  }
}

class Node {
  constructor(produto, esquerda = null, direita = null) {
    this.produto = produto;
    this.esquerda = esquerda;
    this.direita = direita;
  }
}

class ArvoreProduto {
  constructor() {
    this.raiz = null;
    this.qtdProdutosInseridos = 0;
  }

  inserir(id, nome, quantidade_em_estoque) {
    let produtoExistente = this.#buscarNo(id);
    let node;

    if(produtoExistente){
      produtoExistente.produto.nome = nome;
      produtoExistente.produto.quantidade_em_estoque = quantidade_em_estoque;
      node = produtoExistente;

    }else{
      const produto = new Produto(id, nome, quantidade_em_estoque);
      node = new Node(produto);

      if (this.raiz === null) {
        this.raiz = node;
      } else {
        let corrente = this.raiz;

        while (corrente !== null) {
          if (node.produto.id < corrente.produto.id) {
            //* lado esquerdo
            if (corrente.esquerda === null) {
              corrente.esquerda = node;
              break;
            } else {
              corrente = corrente.esquerda;
            }
          } else if (node.produto.id > corrente.produto.id) {
            if (corrente.direita === null) {
              corrente.direita = node;
              break;
            } else {
              corrente = corrente.direita;
            }
          }
        }
      }

      this.qtdProdutosInseridos++;
    }
    return node;
  }

  getProdutoId(id) {
    if (this.raiz === null) return "A lista está vazia.";

    let corrente = this.raiz;
    let retornoBusca;

    while (corrente !== null) {
      if (corrente.produto.id === id) {
        retornoBusca = corrente.produto;
        break;
      } else if (id < corrente.produto.id) {
        corrente = corrente.esquerda;
      } else if (id > corrente.produto.id) {
        corrente = corrente.direita;
      }
    }

    if (!retornoBusca) {
      retornoBusca = `Produto com Id: ${id} não encontrado.`;
    }

    return retornoBusca;
  }

  #buscarNo(id){
     if (this.raiz === null) return null;

    let corrente = this.raiz;
    let noBusca;

    while (corrente !== null) {
      if (corrente.produto.id === id) {
        noBusca = corrente;
        break;
      } else if (id < corrente.produto.id) {
        corrente = corrente.esquerda;
      } else if (id > corrente.produto.id) {
        corrente = corrente.direita;
      }
    }

    if (!noBusca) {
      noBusca = null;
    }

    return noBusca;
  }

  remover(id) {
    if (this.raiz === null) return "A árvore está vazia.";

    let corrente = this.raiz;
    let noAnterior = null;

    while (corrente !== null) {
      if (corrente.produto.id === id) {
        let filho;

        if (corrente.esquerda === null && corrente.direita === null) {
          filho = null;
        } else if (corrente.esquerda === null || corrente.direita === null) {
          if (corrente.esquerda === null) {
            filho = corrente.direita;
          } else {
            filho = corrente.esquerda;
          }
        } else {
          let correnteDoSucessor = corrente.direita;
          let noPai = null;

          while (correnteDoSucessor.esquerda !== null) {
            noPai = correnteDoSucessor;
            correnteDoSucessor = correnteDoSucessor.esquerda;
          }

          corrente.produto = correnteDoSucessor.produto;

          if (noPai === null) {
            corrente.direita = correnteDoSucessor.direita;
          } else {
            noPai.esquerda = correnteDoSucessor.direita;
          }

          this.qtdProdutosInseridos--;
          break;
        }

        if (noAnterior === null) {
          this.raiz = filho;
        } else if (noAnterior.produto.id < id) {
          noAnterior.direita = filho;
        } else {
          noAnterior.esquerda = filho;
        }

        this.qtdProdutosInseridos--;
        break;
      } else {
        if (id < corrente.produto.id) {
          noAnterior = corrente;
          corrente = corrente.esquerda;
        } else if (id > corrente.produto.id) {
          noAnterior = corrente;
          corrente = corrente.direita;
        }
      }
    }
  }
}

const arvore = new ArvoreProduto();

// 1. Inserindo os produtos
arvore.inserir(1, "Mouse", 20);
arvore.inserir(2, "Teclado", 10);
arvore.inserir(3, "Fone de Ouvido", 95);

console.log("--- TESTE 1: Buscar ID 2 (Teclado) ---");
console.log(arvore.getProdutoId(2)); 
// Saída esperada: Produto { id: 2, nome: 'Teclado', quantidade_em_estoque: 10 }

console.log("\n--- Quantidade de produtos antes de remover ---");
console.log("Total:", arvore.qtdProdutosInseridos); // Saída esperada: 3

// 2. Removendo o Fone de Ouvido
arvore.remover(3);

console.log("\n--- TESTE 2: Buscar ID 3 após remoção ---");
console.log(arvore.getProdutoId(3)); 
// Saída esperada: Produto com Id: 3 não encontrado.

console.log("\n--- Quantidade de produtos após remover ---");
console.log("Total:", arvore.qtdProdutosInseridos); // Saída esperada: 2