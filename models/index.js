const sequelize = require('../config/db');
const User = require('./User');
const Bus = require('./Bus');
const Staff = require('./Staff');
const Attendance = require('./Attendance');
const DailyCollection = require('./DailyCollection');
const DieselEntry = require('./DieselEntry');
const Expense = require('./Expense');
const TourBooking = require('./TourBooking');
const RoadTax = require('./RoadTax');
const BusDocument = require('./BusDocument');

// Associations - all bus-linked records cascade-delete-protect via RESTRICT
Bus.hasMany(DailyCollection, { foreignKey: 'busId', onDelete: 'RESTRICT' });
DailyCollection.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(DieselEntry, { foreignKey: 'busId', onDelete: 'RESTRICT' });
DieselEntry.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(Expense, { foreignKey: 'busId', onDelete: 'RESTRICT' });
Expense.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(TourBooking, { foreignKey: 'busId', onDelete: 'RESTRICT' });
TourBooking.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(RoadTax, { foreignKey: 'busId', onDelete: 'RESTRICT' });
RoadTax.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(BusDocument, { foreignKey: 'busId', onDelete: 'RESTRICT' });
BusDocument.belongsTo(Bus, { foreignKey: 'busId' });

Bus.hasMany(Attendance, { foreignKey: 'busId' });
Attendance.belongsTo(Bus, { foreignKey: 'busId' });

Staff.hasMany(Attendance, { foreignKey: 'staffId', onDelete: 'RESTRICT' });
Attendance.belongsTo(Staff, { foreignKey: 'staffId' });

Bus.hasMany(Staff, { foreignKey: 'assignedBusId' });
Staff.belongsTo(Bus, { foreignKey: 'assignedBusId' });

module.exports = {
  sequelize,
  User, Bus, Staff, Attendance, DailyCollection,
  DieselEntry, Expense, TourBooking, RoadTax, BusDocument
};
