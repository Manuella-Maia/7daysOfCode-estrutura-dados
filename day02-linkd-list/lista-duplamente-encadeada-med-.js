//versão com lista duplamente encadeada

class Pasciente{
    #id
    constructor(id, nome, status){
        this.#id = id;
        this.nome = nome;
        this.status = status;
        this.next = null;
        this.prev = null;
    }

    getId(){
        return this.#id;
    }
}

class ListaPascientes{
    #head
    #tail
    #count
    #proximoId
    constructor(){
        this.#head = null;
        this.#tail = null;
        this.#count = 0;
        this.#proximoId = 1;
    }

    adicionarPasciente(nome, status){
        this.validarAdicaoPasciente(nome, status);

        const nodePasciente = new Pasciente(this.#proximoId, nome, status);

        if(this.#head == null){//caso 1: lista vazia
            this.#head = nodePasciente;
            this.#tail = this.#head;
        }else{//caso 2: lista com elementos
            let corrente = this.#tail;
            corrente.next = nodePasciente;
            nodePasciente.prev = corrente;
            this.#tail = nodePasciente;
        }
        this.#proximoId++;
        this.#count++;

        return nodePasciente;//retorna o objeto criado
    }

    removerPasciente(id){//analisar
        this.validarRemocaoPasciente(id);

        let objetoRemovido = {};

        if(this.#head.getId() == id){//caso 1: (remover head) 1 -> null
            objetoRemovido = this.#head;

            if(this.#head.next == null){
                this.#head = null;
                this.#tail = null;
            }else{

                this.#head = this.#head.next;
                this.#head.prev = null;
            }

        }else if(this.#tail.getId() == id){//caso 2: remover o tail 1 -> 2-> 3 -> null
            objetoRemovido = this.#tail;

            this.#tail = this.#tail.prev;
            this.#tail.next = null;

        }else{//caso 3: não é o head e nem o tail
            let corrente = this.#head;

            while(corrente.next != null && corrente.getId() != id){
                corrente = corrente.next;
            }

            if(corrente.getId() == id){
                objetoRemovido = corrente;

                corrente.prev.next = corrente.next;
                corrente.next.prev = corrente.prev;
            }else{
                throw new Error('Pasciente não encontrado.');
            }
        }
        this.#count--;
        return objetoRemovido;//retorna objeto removido
    }

    validarAdicaoPasciente(nome, status){
        if(!nome || !status){
            throw new Error('Dados inválidos.')
        }
    }

    validarRemocaoPasciente(id){
        if(!id || id < 0){
            throw new Error('Id inválido.');
        }
    }

    getListaArray(){
        if(this.size() == 0) return [];

        const arrayDePascientes = [];//1 -> 2 -> 3-> null
        let corrente = this.#head;

        while(corrente != null){
            arrayDePascientes.push({
                id: corrente.getId(),
                nome: corrente.nome,
                status: corrente.status
            });

            corrente = corrente.next;
        }

        return arrayDePascientes;        
    }

    size(){
        return this.#count;
    }
}

const listaDePacientes = new ListaPascientes()

listaDePacientes. adicionarPasciente("Giovanna", "Estável")
listaDePacientes. adicionarPasciente("Lucas", "Tratamento intensivo")
listaDePacientes. adicionarPasciente("Alex", "Crítico")
listaDePacientes.adicionarPasciente("Beatriz", "Estável")

console.log(listaDePacientes.getListaArray())

listaDePacientes.removerPasciente(3)

console.log(listaDePacientes.getListaArray())