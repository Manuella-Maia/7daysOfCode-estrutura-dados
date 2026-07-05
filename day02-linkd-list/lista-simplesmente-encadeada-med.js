//versão simplificada com lista simplesmente encadeada

class Pasciente{
    #id
    constructor(id, nome, status){
        this.#id = id;
        this.nome = nome;
        this.status = status;
        this.next = null;
    }

    getId(){
        return this.#id;
    }
}

class ListaPascientes{
    #head
    #count
    #proximoId
    constructor(){
        this.#head = null;
        this.#count = 0;
        this.#proximoId = 1;
    }

    adicionarPasciente(nome, status){
        this.validarAdicaoPasciente(nome, status);

        const nodePasciente = new Pasciente(this.#proximoId, nome, status);

        if(this.#head == null){//caso 1: lista vazia
            this.#head = nodePasciente;
        }else{//caso 2: lista com elementos
            let corrente = this.#head;

            while(corrente.next != null){
                corrente = corrente.next;
            }

            corrente.next = nodePasciente;
        }

        this.#proximoId++;
        this.#count++;

        return nodePasciente;//retorna o objeto criado
    }

    removerPasciente(id){
        this.validarRemocaoPasciente(id);

        let corrente = this.#head;

        if(corrente.getId() == id){//caso 1: (remover head) 1 -> null
            this.#head = corrente.next;
        }else{//caso 2: não é o head
            let nodeAnterior = undefined;

            while(corrente.next != null && corrente.getId() != id){
                nodeAnterior = corrente;
                corrente = corrente.next;
            }

            if(corrente.getId() == id){
                nodeAnterior.next = corrente.next;
            }else{
                throw new Error('Pasciente não encontrado.');
            }
        }
        this.#count--;
        return corrente;//retorna objeto removido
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
            arrayDePascientes.push(corrente);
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