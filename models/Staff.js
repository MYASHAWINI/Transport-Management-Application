const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 2: driver, conductor, checker master + attendance
const Staff = sequelize.define('Staff', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('driver', 'conductor', 'checker'), allowNull: false },
  phone: { type: DataTypes.STRING },
  licenseNumber: { type: DataTypes.STRING },
  assignedBusId: { type: DataTypes.INTEGER, allowNull: true }
}, { tableName: 'staff', timestamps: true });

module.exports = Staff;
