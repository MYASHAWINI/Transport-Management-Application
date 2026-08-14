const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 1: Daily collection details need bus, route, engine, seat -> master data lives here
const Bus = sequelize.define('Bus', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  busNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
  engineNumber: { type: DataTypes.STRING, allowNull: false },
  chassisNumber: { type: DataTypes.STRING },
  seatCapacity: { type: DataTypes.INTEGER, allowNull: false },
  routeName: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('active', 'under_maintenance', 'inactive'), defaultValue: 'active' }
}, { tableName: 'buses', timestamps: true });

module.exports = Bus;
