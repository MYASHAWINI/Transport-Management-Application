const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/roadTaxController');
module.exports = makeCrudRouter(controller);
