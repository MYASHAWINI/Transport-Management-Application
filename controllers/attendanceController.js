const crudFactory = require('./crudFactory');
const { Attendance, Staff } = require('../models');
const base = crudFactory(Attendance);

// Requirement 2: mark attendance for multiple staff at once for a given date/bus
base.markBulk = async (req, res, next) => {
  try {
    const { date, busId, entries } = req.body; // entries: [{staffId, status, remarks}]
    const records = await Promise.all(entries.map(e =>
      Attendance.upsert({ date, busId, staffId: e.staffId, status: e.status, remarks: e.remarks })
    ));
    res.status(201).json({ message: 'Attendance recorded', count: records.length });
  } catch (err) { next(err); }
};

base.getByDate = async (req, res, next) => {
  try {
    const { date } = req.params;
    const records = await Attendance.findAll({ where: { date }, include: [Staff] });
    res.json(records);
  } catch (err) { next(err); }
};

module.exports = base;
