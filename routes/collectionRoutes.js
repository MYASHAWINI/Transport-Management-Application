const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/collectionController');
module.exports = makeCrudRouter(controller, ['admin', 'manager', 'staff']);
