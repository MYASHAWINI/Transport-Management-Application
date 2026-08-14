const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/expenseController');
module.exports = makeCrudRouter(controller);
