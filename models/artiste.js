const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database')

class Artiste extends Model {}

Artiste.init(
  {
    // Model attributes are defined here
    id: {
        allowNull: false,
        
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      name: {
        type: DataTypes.STRING
      },
      genre: {
        type: DataTypes.STRING
      },
      record_label: {
        type: DataTypes.STRING
      },
      country: {
        type: DataTypes.STRING
      },
      is_married: {
        type: DataTypes.BOOLEAN
      },
      gender: {
        type: DataTypes.ENUM(['Male', 'Female']),
        allowNull: false
      },
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'Artistes', // We need to choose the model name,
    timestamps: true
  },
);

// the defined model is the class itself
// console.log(User === sequelize.models.User); // true
module.exports = Artiste;