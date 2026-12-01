
import { Router } from 'express';
import pedidoController from '../controllers/pedidoController.js';

const router = Router();


router.post('/', (req, res) =>
    pedidoController.cadastrar(req, res)
);


router.get('/', (req, res) =>
    pedidoController.listar(req, res)
);


router.patch('/:id/status', (req, res) =>
    pedidoController.atualizarStatus(req, res)
);

export default router;
