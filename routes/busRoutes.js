const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/busController');
module.exports = makeCrudRouter(controller);
