const crudFactory = require('./crudFactory');
const { Staff } = require('../models');
module.exports = crudFactory(Staff, { defaultOrder: [['name', 'ASC']], searchableDateField: null });
