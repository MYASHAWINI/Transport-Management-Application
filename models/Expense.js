const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 4: Automobile expenses & mechanical (spare parts)
const Expense = sequelize.define('Expense', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  category: { type: DataTypes.ENUM('spare_parts', 'service', 'tyre', 'body_repair', 'other'), allowNull: false },
  description: { type: DataTypes.STRING },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  vendor: { type: DataTypes.STRING }
}, { tableName: 'expenses', timestamps: true });

module.exports = Expense;
