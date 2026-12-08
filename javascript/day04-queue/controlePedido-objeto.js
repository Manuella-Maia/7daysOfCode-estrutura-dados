//versão com objeto 
class Pedido{
    constructor(numero_pedido, mesa, nome_cliente, itens_pedido, valor_total){
        this.numero_pedido = numero_pedido,
        this.mesa = mesa,
        this.nome_cliente = nome_cliente,
        this.itens_pedido = itens_pedido,
        this.valor_total = valor_total
    }
}


class FilaDePedidos{
    constructor(){
        this.queue = {};
        this.count = 0;
        this.idPedido = 1;
        this.primeiroDaFila = 0;
    }

    adicionarPedido(mesa, nome_cliente, itens_pedido, valor_total){
        const pedido = new Pedido(this.idPedido, mesa, nome_cliente, itens_pedido, valor_total);
        this.queue[this.count] = pedido;
        this.count++;
        this.idPedido++;
    }

    removerPedido(){
        if(this.isEmpty()) return undefined;

        const pedidoRemovido = this.queue[this.primeiroDaFila];
        delete this.queue[this.primeiroDaFila];
        this.primeiroDaFila++;

        return pedidoRemovido;
    }

    mostarPedidos(){
        if(this.isEmpty()) return [];

        // let objString = '';
        let objString = []

        for(let i = this.primeiroDaFila; i < this.count; i++){
            // objString += `${JSON.stringify(this.queue[i])},\n`;
            objString.push(this.queue[i])
        }

        return objString;
    }

    size(){
        return this.count - this.primeiroDaFila;
    }

    isEmpty(){
        return this.size() == 0;
    }
}


const fila = new FilaDePedidos();

fila.adicionarPedido(10, "João", ["Hambúrguer", "coca-cola"], "49,90");
fila.adicionarPedido(11, "Maria", ["Pizza"], "79,80");
fila.adicionarPedido(12, "José", ["Sushi"], "119,99");

console.log(fila.mostarPedidos());

const pedidoAtendido = fila.removerPedido();

console.log("pedido removido: ",pedidoAtendido);


console.log(fila.mostarPedidos());