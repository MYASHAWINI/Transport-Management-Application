const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 8: Road tax paid
const RoadTax = sequelize.define('RoadTax', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  paidDate: { type: DataTypes.DATEONLY, allowNull: false },
  validFrom: { type: DataTypes.DATEONLY, allowNull: false },
  validTill: { type: DataTypes.DATEONLY, allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  receiptNumber: { type: DataTypes.STRING }
}, { tableName: 'road_tax', timestamps: true });

module.exports = RoadTax;
