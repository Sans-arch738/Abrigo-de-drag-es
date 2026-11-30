
import express from 'express';
import vacinacaoController from '../controllers/vacinacaoController.js';

const router = express.Router();

// Cadastrar vacinação
router.post('/', (req, res) =>
    vacinacaoController.cadastrar(req, res)
);

// Listar todas as vacinações
router.get('/', (req, res) =>
    vacinacaoController.listar(req, res)
);

// Listar próximas doses
router.get('/proximas', (req, res) =>
    vacinacaoController.listarProximasDoses(req, res)
);

// Listar doses atrasadas
router.get('/atrasadas', (req, res) =>
    vacinacaoController.listarDosesAtrasadas(req, res)
);

export default router;
