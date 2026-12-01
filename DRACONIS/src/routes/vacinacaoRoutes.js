import express from 'express';
import vacinacaoController from '../controllers/vacinacaoController.js';

const router = express.Router();

router.post('/', (req, res) =>
    vacinacaoController.cadastrar(req, res)
);

router.get('/', (req, res) =>
    vacinacaoController.listar(req, res)
);

router.get('/proximas', (req, res) =>
    vacinacaoController.listarProximasDoses(req, res)
);

router.get('/atrasadas', (req, res) =>
    vacinacaoController.listarDosesAtrasadas(req, res)
);

export default router;
