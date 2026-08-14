const crudFactory = require('./crudFactory');
const { Expense } = require('../models');
module.exports = crudFactory(Expense);
