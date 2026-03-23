const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');
const { link } = require('../routes');

const Carrinho = sequelize.define('Carrinho', {
    id: {
        type: DataTypes.INTEGER,    
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'products',
            key: 'id'
        }
    }
},
{
    tableName: 'carrinhos',
    timestamps: true
});
module.exports = Carrinho;
