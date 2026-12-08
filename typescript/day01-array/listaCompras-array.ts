class Produto{
    private id: number;
    private nome: string;
    private quantidade: number;

    constructor(id: number, nome: string, quantidade: number){
        this.id = id; 
        this.nome = nome;
        this.quantidade = quantidade;
    }

    public getId(): number{
        return this.id;
    }

    public getNome(): string{
        return this.nome;
    }

    public getQuantidade(): number{
        return this.quantidade;
    }
}

class ListaCompras{
    private itens: Produto[];
    private count: number;
    private proximoId: number;

    constructor(){
        this.itens = [];
        this.count = 0;
        this.proximoId = 1;
    }

    public adicionarProduto(nome: string, quantidade: number): void{
        this.validarAdicaoProduto(nome, quantidade);

        const produto: Produto = new Produto(this.proximoId, nome, quantidade);

        this.itens.push(produto);
        this.proximoId++;
        this.count++;
    }

    public removerProduto(id: number): void{
        const indexProduto: number = this.validarRemocaoProduto(id);

        this.itens.splice(indexProduto, 1);
        this.count--;
    }

    public listarProdutos(){
        const stringLista = this.itens.map((item) => {
            return {
                id: item.getId(),
                produto: item.getNome(),
                quantidade: item.getQuantidade()
            }
        });

        return stringLista;
    }

    private validarAdicaoProduto(nome: string, quantidade: number): void{
        
        if(!nome || !quantidade){
            throw new Error('O nome e a quantidade do produto devem ser preenchidos.');
        }

        if(quantidade < 0 || quantidade == 0){
            throw new Error('A quantidade deve ser positiva e maior que 0.');
        }

        return
    }

    private validarRemocaoProduto(id: number): number{
        
        if(!id || id < 0){
            throw new Error('O type do id ou valor do id incompativel');
        }

        const idEncontrado = this.itens.findIndex(item => item.getId() == id);

        if(idEncontrado == -1){
            throw new Error('Id não encontrado.');
        }

        return idEncontrado;
    }
}

class ErrorHandler{
    public static tratar(error: unknown): void{
        if(error instanceof Error){
            console.log(`Erro: ${error.message}`);
        }else{
            console.log('Ocorreu um erro inesperado');
        }
    }
}

const lista = new ListaCompras();

try{
    lista.adicionarProduto("arroz", 2);
    lista.adicionarProduto("feijão", 1);
    lista.adicionarProduto("macarrão", 3);
    lista.adicionarProduto("azeite", 1);

    console.log(lista.listarProdutos());
}catch(error){
    ErrorHandler.tratar(error);
}

try{
    lista.removerProduto(3);

    console.log(lista.listarProdutos());
}catch(error){
    ErrorHandler.tratar(error);
}

try{
    lista.removerProduto(3);

    console.log(lista.listarProdutos());
}catch(error){
    ErrorHandler.tratar(error);
}


try{
    lista.removerProduto(4);

    console.log(lista.listarProdutos());
}catch(error){
    ErrorHandler.tratar(error);
}