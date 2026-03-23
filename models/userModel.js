const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');
const { link } = require('../routes');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false    
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
        ,validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    profilePic: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true,
        validate: {
            len: [0, 500] // Limita a bio a no máximo 500 caracteres
        }
    },
    isAdmin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
},
{
    tableName: 'users',
    timestamps: true
});
module.exports = User;
