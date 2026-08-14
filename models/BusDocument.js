const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 9: Buswise insurance, permit, FC, PUCC details (expiry tracking)
const BusDocument = sequelize.define('BusDocument', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.ENUM('insurance', 'permit', 'fitness_certificate', 'pucc'), allowNull: false },
  documentNumber: { type: DataTypes.STRING },
  issueDate: { type: DataTypes.DATEONLY, allowNull: false },
  expiryDate: { type: DataTypes.DATEONLY, allowNull: false },
  cost: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  fileUrl: { type: DataTypes.STRING }
}, { tableName: 'bus_documents', timestamps: true });

module.exports = BusDocument;
