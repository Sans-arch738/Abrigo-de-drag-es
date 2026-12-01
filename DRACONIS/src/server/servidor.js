import express from 'express';
import dragaoRoutes from '../routes/rotas.js';
import adotanteRoutes from '../routes/adotanteRoutes.js';
import serverConfig from '../config/config.js';
import vacinacaoRoutes from '../routes/vacinacaoRoutes.js';
import pedidoAdocaoRoutes from '../routes/pedidoAdocaoRoutes.js';

const app = express();

app.use(express.json());
app.use('/api/vacinacoes', vacinacaoRoutes);

app.use('/api', dragaoRoutes);
app.use('/api/adotantes', adotanteRoutes);

app.use(pedidoAdocaoRoutes);

app.listen(serverConfig.port, () => {
    console.log(
        `Servidor Draconis rodando na porta ${serverConfig.port}`
    );
});
