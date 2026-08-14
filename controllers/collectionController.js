const crudFactory = require('./crudFactory');
const { DailyCollection } = require('../models');
module.exports = crudFactory(DailyCollection);
