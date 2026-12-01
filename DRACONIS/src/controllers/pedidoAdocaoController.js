import pedidoAdocaoService from '../service/pedidoAdocaoService.js';

class PedidoAdocaoController {
    async cadastrar(req, res) {
        try {
            const resultado = await pedidoAdocaoService.cadastrar(req.body);

            return res.status(201).json({
                mensagem: 'Pedido de adoção cadastrado com sucesso!',
                pedido: resultado
            });
        } catch (erro) {
            console.error(erro);
            return res.status(500).json({
                mensagem: 'Erro ao cadastrar pedido de adoção.'
            });
        }
    }

    async listar(req, res) {
        try {
            const resultado = await pedidoAdocaoService.listar();
            return res.status(200).json(resultado);
        } catch (erro) {
            console.error(erro);
            return res.status(500).json({
                mensagem: 'Erro ao listar pedidos de adoção.'
            });
        }
    }

    async editar(req, res) {
        try {
            const atualizado = await pedidoAdocaoService.editar(req.params.id, req.body);

            if (!atualizado) {
                return res.status(404).json({
                    mensagem: 'Pedido de adoção não encontrado.'
                });
            }

            return res.status(200).json({
                mensagem: 'Pedido de adoção atualizado com sucesso!'
            });
        } catch (erro) {
            console.error(erro);
            return res.status(500).json({
                mensagem: 'Erro ao atualizar pedido de adoção.'
            });
        }
    }

    async excluir(req, res) {
        try {
            const removido = await pedidoAdocaoService.excluir(req.params.id);

            if (!removido) {
                return res.status(404).json({
                    mensagem: 'Pedido de adoção não encontrado.'
                });
            }

            return res.status(200).json({
                mensagem: 'Pedido de adoção excluído com sucesso!'
            });
        } catch (erro) {
            console.error(erro);
            return res.status(500).json({
                mensagem: 'Erro ao excluir pedido de adoção.'
            });
        }
    }
}

export default new PedidoAdocaoController();