
import PedidoAdocao from '../models/pedido.js';
import Adotante from '../models/adotante.js';
import dragaoService from '../service/service.js';
import sequelize from '../database/sequelize.js';
import { QueryTypes, Op } from 'sequelize';
class PedidoController {

   
    async cadastrar(req, res) {
        try {
            const { adotanteId, dragaoId } = req.body;

            if (!Number.isInteger(adotanteId) ||
                !Number.isInteger(dragaoId) ||
                adotanteId <= 0 || dragaoId <= 0) {
                return res.status(400).json({
                    mensagem: 'Informe IDs inteiros positivos.'
                });
            }

           
            const adotante = await Adotante.findByPk(adotanteId);

            if (!adotante) {
                return res.status(404).json({
                    mensagem: 'Adotante não encontrado.'
                });
            }

            
            const dragao = await dragaoService.buscarPorId(dragaoId);

            if (!dragao) {
                return res.status(404).json({
                    mensagem: 'Dragão não encontrado.'
                });
            }

            // Verificar disponibilidade
            if (dragao.situacao !== 'Disponível para adoção') {
                return res.status(400).json({
                    mensagem: 'Dragão indisponível para adoção.'
                });
            }

            
            const pedidoExistente = await PedidoAdocao.findOne({
                where: {
                    adotanteId,
                    dragaoId,
                    status: ['em análise', 'visita agendada']
                }
            });

            if (pedidoExistente) {
                return res.status(409).json({
                    mensagem: 'Já existe um pedido ativo para esse adotante e dragão.'
                });
            }

            
            const pedido = await PedidoAdocao.create({
                adotanteId,
                dragaoId
            });

            return res.status(201).json({
                mensagem: 'Pedido cadastrado com sucesso!',
                pedido
            });

        } catch (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao cadastrar pedido.',
                erro: erro.message
            });
        }
    }

   
    async listar(req, res) {
        try {
            const pedidos = await PedidoAdocao.findAll();

            return res.status(200).json(pedidos);

        } catch (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao listar pedidos.',
                erro: erro.message
            });
        }
    }

    
async atualizarStatus(req, res) {
    const { id } = req.params;
    const { status, dataVisita } = req.body;

    const statusPermitidos = [
        'em análise',
        'visita agendada',
        'aprovado',
        'recusado'
    ];

    if (!statusPermitidos.includes(status)) {
        return res.status(400).json({
            mensagem: 'Status inválido.'
        });
    }

    if (
        status === 'visita agendada' &&
        (!dataVisita || Number.isNaN(Date.parse(dataVisita)))
    ) {
        return res.status(400).json({
            mensagem: 'Informe uma data de visita válida.'
        });
    }

    try {
        const resultado = await sequelize.transaction(
            async (transaction) => {
                const pedido = await PedidoAdocao.findByPk(id, {
                    transaction,
                    lock: transaction.LOCK.UPDATE
                });

                if (!pedido) {
                    return {
                        codigo: 404,
                        mensagem: 'Pedido não encontrado.'
                    };
                }

                if (
                    pedido.status === 'aprovado' ||
                    pedido.status === 'recusado'
                ) {
                    return {
                        codigo: 409,
                        mensagem: 'Este pedido já foi finalizado.'
                    };
                }

                if (status === 'aprovado') {
                    const dragoes = await sequelize.query(
                        'SELECT * FROM dragoes WHERE id = :id FOR UPDATE',
                        {
                            replacements: { id: pedido.dragaoId },
                            type: QueryTypes.SELECT,
                            transaction
                        }
                    );

                    const dragao = dragoes[0];

                    if (!dragao) {
                        return {
                            codigo: 404,
                            mensagem: 'Dragão não encontrado.'
                        };
                    }

                    if (dragao.situacao !== 'Disponível para adoção') {
                        return {
                            codigo: 409,
                            mensagem: 'Dragão indisponível para adoção.'
                        };
                    }

                    const [outrosPedidos] = await PedidoAdocao.update(
                        { status: 'recusado', dataVisita: null },
                        {
                            where: {
                                dragaoId: pedido.dragaoId,
                                status: ['em análise', 'visita agendada'],
                                id: { [Op.ne]: pedido.id }
                            },
                            transaction
                        }
                    );

                    await sequelize.query(
                        `UPDATE dragoes
                         SET situacao = 'Adotado'
                         WHERE id = :id`,
                        {
                            replacements: { id: pedido.dragaoId },
                            transaction
                        }
                    );
                }

                await pedido.update(
                    {
                        status,
                        dataVisita:
                            status === 'visita agendada'
                                ? dataVisita
                                : null
                    },
                    { transaction }
                );

                return {
                    codigo: 200,
                    mensagem: 'Status atualizado com sucesso!',
                    pedido
                };
            }
        );

        return res.status(resultado.codigo).json(resultado);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao atualizar status.',
            erro: erro.message
        });
    }
}
}



export default new PedidoController();
