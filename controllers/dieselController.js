const crudFactory = require('./crudFactory');
const { DieselEntry } = require('../models');
const base = crudFactory(DieselEntry);

// auto-calc totalCost server-side so the frontend can't send a wrong value
const originalCreate = base.create;
base.create = async (req, res, next) => {
  req.body.totalCost = parseFloat(req.body.litres) * parseFloat(req.body.ratePerLitre);
  return originalCreate(req, res, next);
};
module.exports = base;
