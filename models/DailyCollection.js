const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 1: Daily collection details - bus, route, engine, seat, no. of tickets, amount
const DailyCollection = sequelize.define('DailyCollection', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  tripCount: { type: DataTypes.INTEGER, defaultValue: 1 },
  ticketsSold: { type: DataTypes.INTEGER, defaultValue: 0 },
  cashCollection: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  onlineCollection: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  totalCollection: {
    type: DataTypes.VIRTUAL,
    get() {
      return parseFloat(this.getDataValue('cashCollection') || 0) + parseFloat(this.getDataValue('onlineCollection') || 0);
    }
  }
}, { tableName: 'daily_collections', timestamps: true });

module.exports = DailyCollection;
