import express from 'express';
import pedidoAdocaoController from '../controllers/pedidoAdocaoController.js';

const router = express.Router();

router.post('/pedidos', (req, res) =>
    pedidoAdocaoController.cadastrar(req, res)
);

router.get('/pedidos', (req, res) =>
    pedidoAdocaoController.listar(req, res)
);

router.put('/pedidos/:id', (req, res) =>
    pedidoAdocaoController.editar(req, res)
);

router.delete('/pedidos/:id', (req, res) =>
    pedidoAdocaoController.excluir(req, res)
);

export default router;