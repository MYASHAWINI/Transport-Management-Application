const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/dieselController');
module.exports = makeCrudRouter(controller, ['admin', 'manager', 'staff']);
