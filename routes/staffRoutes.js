const makeCrudRouter = require('./_makeCrudRouter');
const controller = require('../controllers/staffController');
module.exports = makeCrudRouter(controller);
