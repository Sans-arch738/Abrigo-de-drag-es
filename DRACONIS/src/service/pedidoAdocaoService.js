import connection from '../database/connection.js';

class PedidoAdocaoService {
    async cadastrar(dados) {
        const { idDragao, idAdotante, dataPedido, status, observacoes } = dados;

        const sql = `
            INSERT INTO pedidos_adocao (idDragao, idAdotante, dataPedido, status, observacoes)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [resultado] = await connection.query(sql, [
            idDragao,
            idAdotante,
            dataPedido,
            status || 'Em análise',
            observacoes || null
        ]);

        return {
            id: resultado.insertId,
            idDragao,
            idAdotante,
            dataPedido,
            status: status || 'Em análise',
            observacoes: observacoes || null
        };
    }

    async listar() {
        // Quando a tabela 'adotantes' for criada no SQL, basta descomentar o segundo LEFT JOIN
        const sql = `
            SELECT 
                p.*,
                d.nome AS nomeDragao
            FROM pedidos_adocao p
            LEFT JOIN dragoes d ON p.idDragao = d.id
            ORDER BY p.id DESC
        `;

        const [linhas] = await connection.query(sql);
        return linhas;
    }

    async editar(id, dados) {
        const { idDragao, idAdotante, dataPedido, status, observacoes } = dados;

        const sql = `
            UPDATE pedidos_adocao
            SET idDragao = ?, idAdotante = ?, dataPedido = ?, status = ?, observacoes = ?
            WHERE id = ?
        `;

        const [resultado] = await connection.query(sql, [
            idDragao,
            idAdotante,
            dataPedido,
            status,
            observacoes || null,
            id
        ]);

        return resultado.affectedRows > 0;
    }

    async excluir(id) {
        const sql = 'DELETE FROM pedidos_adocao WHERE id = ?';
        const [resultado] = await connection.query(sql, [id]);
        return resultado.affectedRows > 0;
    }
}

export default new PedidoAdocaoService();