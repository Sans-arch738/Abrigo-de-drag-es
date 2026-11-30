
import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';

const PedidoAdocao = sequelize.define('PedidoAdocao', {
    adotanteId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    dragaoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    dataPedido: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            'em análise',
            'visita agendada',
            'aprovado',
            'recusado'
        ),
        defaultValue: 'em análise',
        allowNull: false
    },

    dataVisita: {
        type: DataTypes.DATE,
        allowNull: true
    }
});

export default PedidoAdocao;
