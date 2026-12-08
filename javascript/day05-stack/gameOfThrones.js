class Livro{
    constructor(id_livro, nome, autor, numero_paginas, numero_na_saga){
        this.id_livro = id_livro;
        this.nome = nome;
        this.autor = autor;
        this.numero_paginas = numero_paginas;
        this.numero_na_saga = numero_na_saga;
    }
}

class PilhaDeLivros{
    constructor(){
        this.pilha = [];
        this.count = 0;
        this.idLivro = 1;
    }

    adicionarLivro(nome, autor, numero_paginas, numero_na_saga){
        const livro = new Livro(this.idLivro, nome, autor, numero_paginas, numero_na_saga);
        this.pilha.push(livro);
        this.count++;
        this.idLivro++;
    }

    removerLivro(){
        const livroRemovido = this.topoDaPilha();
        this.pilha.pop();
        this.count--;

        return livroRemovido;
    }

    topoDaPilha(){
        return this.pilha[this.count - 1];
    }

    tamanhoDaPilha(){
        return this.count;
    }

    isEmpty(){
        return this.tamanhoDaPilha() == 0;
    }

    mostrarPilhaDeLivros(){
        if(this.isEmpty()) return [];

        return this.pilha;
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