import express from 'express';
import cors from 'cors';
import dragaoRoutes from '../routes/rotas.js';
import adotanteRoutes from '../routes/adotanteRoutes.js';
import serverConfig from '../config/config.js';
import vacinacaoRoutes from '../routes/vacinacaoRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/vacinacoes', vacinacaoRoutes);

app.use('/api', dragaoRoutes);
app.use('/api/adotantes', adotanteRoutes);

app.listen(serverConfig.port, () => {
    console.log(
        `Servidor Draconis rodando na porta ${serverConfig.port}`
    );
});
