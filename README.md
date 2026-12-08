# 7 Days of Code - Estruturas de Dados em JavaScript

Este repositório reúne soluções para os desafios do projeto 7 Days of Code da Alura, com foco em estruturas de dados implementadas em JavaScript.

A ideia principal é praticar e compreender, na prática, como funcionam estruturas como arrays, listas encadeadas, filas, pilhas, tabelas hash e árvores, aplicando cada uma delas em cenários simples e reais.

## Objetivo

O projeto foi organizado para:

- estudar estruturas de dados de forma prática;
- resolver desafios com implementação manual das estruturas;
- comparar diferentes abordagens para o mesmo problema;
- fortalecer a lógica de programação e o pensamento computacional.

## Estrutura do repositório

- day01-array: implementação de uma lista de compras com array.
- day02-linkd-list: exercícios com listas simplesmente e duplamente encadeadas.
- day03-doubly-linked-list: controle de estoque utilizando lista duplamente encadeada.
- day04-queue: implementação de filas para controle de pedidos.
- day05-stack: uso de pilhas para representar uma coleção de livros e uma simulação inspirada em Game of Thrones.
- day06-hasmap: implementação de uma tabela hash para gerenciamento de jogadores e pontuação.
- day07-arvores: uso de uma árvore binária de busca para controlar produtos em estoque.

## Executar um exercício
npm run dev -- typescript/day01-array/listaCompras.ts

## Compilar o projeto
npm run build

## Desafios e estruturas aplicadas

### Day 01 - Array
Caminho: day01-array/listaCompras-array.js

Neste desafio foi criada uma lista de compras usando array como estrutura principal.

O foco foi em:
- adicionar produtos;
- remover produtos;
- listar itens;
- validar entradas.

Essa implementação serviu como base para entender o funcionamento simples e direto de uma estrutura linear.

### Day 02 - Lista encadeada
Caminho: day02-linkd-list

Neste desafio foram exploradas duas variações de listas encadeadas:

- lista simplesmente encadeada;
- lista duplamente encadeada.

A proposta foi representar pacientes ou itens de forma dinâmica, sem depender de índices fixos, como acontece com arrays.

Principais conceitos praticados:
- nós e ponteiros;
- inserção no fim da lista;
- remoção de elementos;
- navegação entre os nós.

### Day 03 - Lista duplamente encadeada
Caminho: day03-doubly-linked-list/controleEstoque.js

Aqui a ideia foi construir um sistema de controle de estoque com uma lista duplamente encadeada.

Foram implementadas operações como:
- adicionar produtos;
- remover produtos;
- atualizar quantidade em estoque;
- listar produtos cadastrados.

A estrutura duplamente encadeada permitiu percorrer os itens tanto para frente quanto para trás, o que é útil em cenários de navegação mais flexível.

### Day 04 - Fila (Queue)
Caminho: day04-queue

Neste desafio foram criadas filas para representar pedidos de clientes.

A estrutura aplicada foi a fila, seguindo o princípio FIFO (First In, First Out), em que o primeiro pedido a entrar é o primeiro a sair.

As implementações mostraram:
- inserção de pedidos;
- remoção de pedidos atendidos;
- visualização da fila atual.

### Day 05 - Pilha (Stack)
Caminho: day05-stack

O desafio de pilhas foi resolvido com a representação de livros em uma estrutura LIFO (Last In, First Out).

A estrutura praticada permitiu:
- adicionar itens ao topo;
- remover itens do topo;
- visualizar a pilha atual;
- entender a lógica de empilhar e desempilhar.

### Day 06 - Tabela hash
Caminho: day06-hasmap/desafioHasTabelAlura.js

Neste desafio foi implementada uma tabela hash para armazenar jogadores e suas pontuações.

A estrutura foi usada para:
- calcular um índice a partir de uma chave;
- armazenar dados com colisão tratada de forma simples;
- atualizar pontuações;
- remover jogadores;
- listar resultados ordenados.

Esse exercício mostrou como tabelas hash são eficientes para buscas e acesso rápido a dados.

### Day 07 - Árvore binária de busca
Caminho: day07-arvores/estoqueArvore.js

No último desafio, foi criada uma árvore binária de busca para organizar produtos em estoque.

A estrutura aplicada permitiu:
- inserir produtos com base no ID;
- buscar produtos por ID;
- remover produtos;
- manter a organização da árvore de forma hierárquica.

Esse desafio introduziu o conceito de árvore e mostrou como a busca pode ser feita de forma mais eficiente em determinados cenários.

## Como executar

Cada arquivo pode ser executado diretamente com Node.js. Exemplo:

```bash
node day07-arvores/estoqueArvore.js
```

## Aprendizados gerais

Ao longo do projeto, foram trabalhados conceitos importantes de:

- estrutura de dados linear e não linear;
- organização e acesso a dados;
- eficiência em operações de inserção, remoção e busca;
- lógica de implementação manual de estruturas comuns.

## Conclusão

Este repositório funciona como um material de estudo prático para reforçar os conceitos de estrutura de dados, usando exemplos pequenos, claros e progressivos, seguindo o desafio do 7 Days of Code da Alura.
