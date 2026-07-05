class Produto{
    #id
    constructor(id, nome, quantidade){
        this.#id = id;
        this.nome = nome;
        this.quantidade = quantidade;
    }

    getId(){
        return this.#id;
    }
}

class ListaCompras{
    #itens
    #count
    #proximoId
    constructor(){
        this.#itens = [];
        this.#count = 0;
        this.#proximoId = 1;
    }

    adicionarProduto(nome, quantidade){
        this.#validarAdicaoProduto(nome, quantidade);

        const produto = new Produto(this.#proximoId, nome, quantidade);

        this.#itens.push(produto);
        this.#proximoId++;
        this.#count++;
    }

    removerProduto(id){
        const indexProduto = this.#validarRemocaoProduto(id);

        this.#itens.splice(indexProduto, 1);
        this.#count--;
    }

    listarProdutos(){
        const stringLista = this.#itens.map((item) => {
            return {
                id: item.getId(),
                produto: item.nome,
                quantidade: item.quantidade
            }
        });

        return stringLista;
    }

    #validarAdicaoProduto(nome, quantidade){
        if(!nome || !quantidade){
            throw new Error('O nome e a quantidade do produto devem ser preenchidos.');
        }

        if(quantidade < 0 || quantidade == 0){
            throw new Error('A quantidade deve ser positiva e maior que 0.');
        }

        //implementar verificação de nome do produto

        return
    }

    #validarRemocaoProduto(id){
        if(!id || id < 0){
            throw new Error('O type do id ou valor do id incompativel');
        }

        const idEncontrado = this.#itens.findIndex(item => item.getId() == id);

        if(idEncontrado == -1){
            throw new Error('Id não encontrado.');
        }

        return idEncontrado;
    }
}

const lista = new ListaCompras();

lista.adicionarProduto("arroz", 2);
lista.adicionarProduto("feijão", 1);
lista.adicionarProduto("macarrão", 3);
lista.adicionarProduto("azeite", 1);

console.log(lista.listarProdutos());

lista.removerProduto(3);

console.log(lista.listarProdutos());