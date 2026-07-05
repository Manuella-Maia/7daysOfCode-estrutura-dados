//versão com array -> remoção simples mas O (n)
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
        this.queue = [];
        this.count = 0;
        this.proximoPedido = 1;
    }

    adicionarPedido(mesa, nome_cliente, itens_pedido, valor_total){
        //validação
        const pedido = new Pedido(this.proximoPedido, mesa, nome_cliente, itens_pedido, valor_total);
        this.queue.push(pedido);
        this.count++;
        this.proximoPedido++;
    }

    removerPedido(){
        //validação
        const pedidoRemovido = this.queue[0];
        this.queue.shift();
        this.count--;

        return pedidoRemovido;
    }

    mostarPedidos(){
        if(this.count == 0) return [];

        return this.queue;
    }
}


const fila = new FilaDePedidos();

fila.adicionarPedido(10, "João", "Hambúrguer", "49,90");
fila.adicionarPedido(11, "Maria", "Pizza", "79,80");
fila.adicionarPedido(12, "José", "Sushi", "119,99");

console.log(fila.mostarPedidos());

const pedidoAtendido = fila.removerPedido();

console.log("Pedido atentido: \n", pedidoAtendido);

console.log(fila.mostarPedidos());