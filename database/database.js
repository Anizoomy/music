const { Sequelize } = require('sequelize')


const sequelize = new Sequelize('music', 'root', 'olayemihabeebolawale', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;