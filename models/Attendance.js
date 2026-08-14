const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Attendance = sequelize.define('Attendance', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  staffId: { type: DataTypes.INTEGER, allowNull: false },
  busId: { type: DataTypes.INTEGER, allowNull: true },
  status: { type: DataTypes.ENUM('present', 'absent', 'leave', 'half_day'), defaultValue: 'present' },
  remarks: { type: DataTypes.STRING }
}, {
  tableName: 'attendance',
  timestamps: true,
  indexes: [{ unique: true, fields: ['date', 'staffId'] }]
});

module.exports = Attendance;
