const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Requirement 7: Tour booking - advance paid, balance amt, calendar view by date/month
const TourBooking = sequelize.define('TourBooking', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  busId: { type: DataTypes.INTEGER, allowNull: false },
  customerName: { type: DataTypes.STRING, allowNull: false },
  customerPhone: { type: DataTypes.STRING },
  fromDate: { type: DataTypes.DATEONLY, allowNull: false },
  toDate: { type: DataTypes.DATEONLY, allowNull: false },
  destination: { type: DataTypes.STRING },
  totalAmount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  advancePaid: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  balanceAmount: {
    type: DataTypes.VIRTUAL,
    get() {
      return parseFloat(this.getDataValue('totalAmount') || 0) - parseFloat(this.getDataValue('advancePaid') || 0);
    }
  },
  status: { type: DataTypes.ENUM('booked', 'ongoing', 'completed', 'cancelled'), defaultValue: 'booked' }
}, { tableName: 'tour_bookings', timestamps: true });

module.exports = TourBooking;
