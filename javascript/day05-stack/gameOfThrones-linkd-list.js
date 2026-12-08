class Livro{
    constructor(id_livro, nome, autor, numero_paginas, numero_na_saga){
        this.id_livro = id_livro;
        this.nome = nome;
        this.autor = autor;
        this.numero_paginas = numero_paginas;
        this.numero_na_saga = numero_na_saga;
        this.proximo_livro = null;
        this.anterior_livro = null;
    }
}

class PilhaDeLivros{
    constructor(){
        this.head = null;
        this.tail = null;
        this.count = 0;
        this.idLivro = 1;
    }//2 -> 1 -> 2 -> 3 -> null

    adicionarLivro(nome, autor, numero_paginas, numero_na_saga){
        const livro = new Livro(this.idLivro, nome, autor, numero_paginas, numero_na_saga);

        if(this.tamanhoDaPilha() == 0){
            this.head = livro;
            this.tail = this.head;
        }else{
            livro.proximo_livro = this.head;
            this.head.anterior_livro = livro;
            this.head = livro;
        }
        this.count++;
        this.idLivro++;

        return livro;
    }

    removerLivro(){
        if(this.isEmpty()) return undefined;

        const livroRemovido = this.topoDaPilha();

        if(this.count == 1){
            this.head = null;
            this.tail = null;
        }else{
            this.head = this.head.proximo_livro;
            this.head.anterior_livro = null;
        }  

        this.count--;

        return livroRemovido;
    }

    topoDaPilha(){
        return {
            id_livro: this.head.id_livro,
            nome: this.head.nome,
            autor: this.head.autor,
            numero_paginas: this.head.numero_paginas,
            numero_na_saga: this.head.numero_na_saga,
            proximo_livro: this.head.proximo_livro ? this.head.proximo_livro.id_livro : null,
            anterior_livro: this.head.anterior_livro ? this.head.anterior_livro.id_livro : null
        };
    }

    tamanhoDaPilha(){
        return this.count;
    }

    isEmpty(){
        return this.tamanhoDaPilha() == 0;
    }

    mostrarPilhaDeLivros(){
        if(this.isEmpty()) return [];

        let arrayLivros = [];
        let corrente = this.head;

        while(corrente != null){
            arrayLivros.push({
                id_livro: corrente.id_livro,
                nome: corrente.nome,
                autor: corrente.autor,
                numero_paginas: corrente.numero_paginas,
                numero_na_saga: corrente.numero_na_saga,
                proximo_livro: corrente.proximo_livro ? corrente.proximo_livro.id_livro : null,
                anterior_livro: corrente.anterior_livro ? corrente.anterior_livro.id_livro : null
            });

            corrente = corrente.proximo_livro;
        }

        return arrayLivros
    }
}

const pilha = new PilhaDeLivros();

pilha.adicionarLivro("A Guerra dos Tronos", "Jon Wik", 600, 1);
pilha.adicionarLivro("A Fúria dos Reis", "Jon Wik", 648, 2);
pilha.adicionarLivro("A Tormenta das Espadas", "Jon Wik", 848, 3);
pilha.adicionarLivro("O Festim dos Corvos", "Jon Wik", 608, 4);
pilha.adicionarLivro("A Dança dos Dragões", "Jon Wik", 336, 5);

console.log(pilha.mostrarPilhaDeLivros());

console.log('Topo da pilha', pilha.topoDaPilha());


const livroRemovido = pilha.removerLivro();
console.log('Livro removido: ', livroRemovido);

console.log(pilha.mostrarPilhaDeLivros());