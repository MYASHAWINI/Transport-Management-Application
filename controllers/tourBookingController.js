const crudFactory = require('./crudFactory');
const { TourBooking } = require('../models');
const { Op } = require('sequelize');
const base = crudFactory(TourBooking, { searchableDateField: 'fromDate' });

// Requirement 7(i): Calendar view - bookings for a given month, keyed by date
base.getCalendar = async (req, res, next) => {
  try {
    const { year, month } = req.params; // month = 1-12
    const start = `${year}-${String(month).padStart(2, '0')}-01`;
    const endDate = new Date(year, month, 0).getDate();
    const end = `${year}-${String(month).padStart(2, '0')}-${endDate}`;

    const bookings = await TourBooking.findAll({
      where: {
        [Op.or]: [
          { fromDate: { [Op.between]: [start, end] } },
          { toDate: { [Op.between]: [start, end] } }
        ]
      }
    });
    res.json(bookings);
  } catch (err) { next(err); }
};
module.exports = base;
