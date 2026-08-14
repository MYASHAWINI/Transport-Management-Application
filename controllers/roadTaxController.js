const crudFactory = require('./crudFactory');
const { RoadTax } = require('../models');
module.exports = crudFactory(RoadTax, { defaultOrder: [['validTill', 'ASC']], searchableDateField: 'paidDate' });
