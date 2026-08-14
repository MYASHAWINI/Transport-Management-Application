const crudFactory = require('./crudFactory');
const { Bus } = require('../models');
module.exports = crudFactory(Bus, { defaultOrder: [['busNumber', 'ASC']], searchableDateField: null });
