class Produto{
    #id
    #codigo_de_barras
    constructor(id, nome, codigo_de_barras, valor, quantidade_em_estoque){
        this.#id = id;
        this.nome = nome;
        this.#codigo_de_barras = codigo_de_barras;
        this.valor = valor;
        this.quantidade_em_estoque = quantidade_em_estoque;

        this.next = null;
        this.prev = null;
    }

    getId(){
        return this.#id;
    }

    getCodigoDeBarras(){
        return this.#codigo_de_barras;
    }
}

class ListaProdutos{
    #head
    #tail
    #proximoId
    #count
    constructor(proximoId = 1){
        this.#head = null;
        this.#tail = null;
        this.#count = 0;
        this.#proximoId = proximoId;
    }

    adicionarProduto(codigo_de_barras, nome, valor, quantidade_em_estoque){
        this.validarAdicaoProduto(codigo_de_barras, nome, valor, quantidade_em_estoque);

        const novoProduto = new Produto(this.#proximoId, nome, codigo_de_barras, valor, quantidade_em_estoque);

        if(this.#head == null){//caso 1: lista vazia
            this.#head = novoProduto;
            this.#tail = this.#head;
        }else{
            let corrente = this.#tail;
            this.#tail.next = novoProduto;
            novoProduto.prev = corrente;
            this.#tail = novoProduto;
        }

        this.#count++;
        this.#proximoId++;
        
        return novoProduto;
    }

    removerProduto(id){
        this.validarRemocaoProduto(id);

        if(this.#head == null) return undefined;

        let objetoRemovido = {};

        if(this.#head.getId() == id){
            objetoRemovido = this.#head;

            if(this.#head.next == null){//1 -> null
                this.#head = null;
                this.#tail = null;
            }else{  
                this.#head = this.#head.next;
                this.#head.prev = null;
            }
        }else if(this.#tail.getId() == id){
            objetoRemovido = this.#tail;

            this.#tail = this.#tail.prev
            this.#tail.next = null;
        }else{
            let corrente = this.#head;

            while(corrente.next != null && corrente.getId() != id){
                corrente = corrente.next;
            }

            if(corrente.getId() == id){
                objetoRemovido = corrente;

                corrente.prev.next = corrente.next;
                corrente.next.prev = corrente.prev;
            }else{
                throw new Error('Produto não encontrado.');
            }
        }

        this.#count--;
        return objetoRemovido;
    }

    atualizarQuantidade(id, quantidadeAtualizada){
        //validação
        if(this.#head == null) return undefined;

        let objetoAtualizado = {};

        if(this.#head.getId() == id){
            this.#head.quantidade_em_estoque = quantidadeAtualizada;
            objetoAtualizado = this.#head;

        }else if(this.#tail.getId() == id){
            this.#tail.quantidade_em_estoque = quantidadeAtualizada;
            objetoAtualizado = this.#tail;

        }else{
            let corrente = this.#head;

            while(corrente.next != null && corrente.getId() != id){
                corrente = corrente.next;
            }

            if(corrente.getId() == id){
                corrente.quantidade_em_estoque = quantidadeAtualizada;
                objetoAtualizado = corrente;
            }else{
                throw new Error('Produto não encontrado.');
            }
        }
        return objetoAtualizado;
    }

    listarProdutos(){
        if(this.tamanho() == 0) return [];

        let arrayProdutos = [];
        let corrente = this.#head;

        while(corrente != null){
            arrayProdutos.push({
                id: corrente.getId(),
                codigo: corrente.getCodigoDeBarras(),
                nome: corrente.nome,
                valor: corrente.valor,
                quantidade_em_estoque: corrente.quantidade_em_estoque
            });

            corrente = corrente.next;
        }

        return arrayProdutos;
    }

    validarRemocaoProduto(id){
        if(!id || id < 0){
            throw new Error('Id inválido.');
        }
    }

    validarAdicaoProduto(codigo_de_barras, nome, valor, quantidade_em_estoque){
        if(!nome || !codigo_de_barras || !valor || !quantidade_em_estoque){
            throw new Error('Dados ausentes.');
        }
    }

    tamanho(){
        return this.#count;
    }
    //melhorar logica de validações e implementar metodos de busca por id e por codigo de barras
}

const listaDeProdutos = new ListaProdutos();

listaDeProdutos.adicionarProduto("001", "Arroz", 10.50, 50);
listaDeProdutos.adicionarProduto("002", "Feijão", 8.90, 30);
listaDeProdutos.adicionarProduto("003", "Macarrão", 5.99, 70);
listaDeProdutos.adicionarProduto("004", "Óleo", 7.50, 20);

console.log(listaDeProdutos.listarProdutos());

listaDeProdutos.atualizarQuantidade(2, 40);

console.log(listaDeProdutos.listarProdutos());

listaDeProdutos.removerProduto(2)

console.log(listaDeProdutos.listarProdutos());