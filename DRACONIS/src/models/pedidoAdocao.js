const { DataTypes } = require('sequelize');
const sequelize = require('../database/sequelize');
const Dragao = require('./DRAGAO');
const Adotante = require('./adotante');

const PedidoAdocao = sequelize.define('PedidoAdocao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  dragaoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Dragao, key: 'id' }
  },
  adotanteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Adotante, key: 'id' }
  },
  dataPedido: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.ENUM('Em análise', 'Entrevista agendada', 'Aprovado', 'Recusado'),
    allowNull: false,
    defaultValue: 'Em análise'
  },
  observacoes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'pedidos_adocao',
  timestamps: false
});

PedidoAdocao.belongsTo(Dragao, { foreignKey: 'dragaoId', as: 'dragao' });
PedidoAdocao.belongsTo(Adotante, { foreignKey: 'adotanteId', as: 'adotante' });

module.exports = PedidoAdocao;