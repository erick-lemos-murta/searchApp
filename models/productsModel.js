//carregar a classe DataTypes do módulo 'sequelize'
const { DataTypes } = require('sequelize');

//carregar a instância do sequelize criada no arquivo 'config/database.js'
const sequelize = require('../config/database');
const { link } = require('../routes');

//definir o modelo 'Product' com os campos e suas características
const Product = sequelize.define('Product', {
   id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
   },
   name: {
      type: DataTypes.STRING,
      allowNull: false
   },
   price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
   },
   description: {
        type: DataTypes.TEXT,
        allowNull: false
   },
   site:{
        type: DataTypes.STRING,
        allowNull: false
   },
   link:{
        type: DataTypes.STRING,
        allowNull: false
   }
},
{
    tableName: 'products', // nome da tabela no banco de dados
    timestamps: true, // ativa os campos createdAt e updatedAt
}
);



//tornar o modelo 'Product' público para uso em outros arquivos
module.exports = Product;