
import sequelize from './database/sequelize.js';
import PedidoAdocao from './models/pedido.js';

async function criarTabela() {
    try {
        await sequelize.authenticate();

        console.log('Banco conectado com sucesso!');

        await PedidoAdocao.sync();

        console.log('Tabela de pedidos verificada/criada!');
    } catch (erro) {
        console.error('Erro ao criar tabela:', erro.message);
    } finally {
        await sequelize.close();
    }
}

criarTabela();
