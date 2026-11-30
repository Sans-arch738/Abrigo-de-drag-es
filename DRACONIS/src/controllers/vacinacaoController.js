
import vacinacaoService from '../service/vacinacaoService.js';

class VacinacaoController {

    async cadastrar(req, res) {
        try {
            const resultado = await vacinacaoService.cadastrar(req.body);

            return res.status(201).json({
                mensagem: 'Vacinação cadastrada com sucesso!',
                vacinacao: resultado
            });

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao cadastrar vacinação.'
            });
        }
    }

    async listar(req, res) {
        try {
            const resultado = await vacinacaoService.listar();

            return res.status(200).json(resultado);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao listar vacinações.'
            });
        }
    }

    async listarProximasDoses(req, res) {
        try {
            const resultado =
                await vacinacaoService.listarProximasDoses();

            return res.status(200).json(resultado);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao listar próximas doses.'
            });
        }
    }

    async listarDosesAtrasadas(req, res) {
        try {
            const resultado =
                await vacinacaoService.listarDosesAtrasadas();

            return res.status(200).json(resultado);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao listar doses atrasadas.'
            });
        }
    }

}

export default new VacinacaoController();
