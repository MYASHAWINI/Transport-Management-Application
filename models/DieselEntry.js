const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 3: Daily diesel details
const DieselEntry = sequelize.define('DieselEntry', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  litres: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  ratePerLitre: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  totalCost: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  odometerReading: { type: DataTypes.INTEGER },
  pumpName: { type: DataTypes.STRING }
}, { tableName: 'diesel_entries', timestamps: true });

module.exports = DieselEntry;
