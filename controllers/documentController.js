const crudFactory = require('./crudFactory');
const { BusDocument } = require('../models');
const { Op } = require('sequelize');
const base = crudFactory(BusDocument, { defaultOrder: [['expiryDate', 'ASC']], searchableDateField: 'issueDate' });

// Requirement 9: surface documents expiring soon (insurance/permit/FC/PUCC) for alerts
base.getExpiringSoon = async (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const today = new Date();
    const future = new Date();
    future.setDate(today.getDate() + days);
    const records = await BusDocument.findAll({
      where: { expiryDate: { [Op.between]: [today.toISOString().slice(0,10), future.toISOString().slice(0,10)] } },
      order: [['expiryDate', 'ASC']]
    });
    res.json(records);
  } catch (err) { next(err); }
};
module.exports = base;
