const router = require('express').Router();
const { authenticate, authorize } = require('../middleware/auth');
const controller = require('../controllers/tourBookingController');

router.use(authenticate);
router.get('/calendar/:year/:month', controller.getCalendar);
router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', authorize('admin', 'manager'), controller.create);
router.put('/:id', authorize('admin', 'manager'), controller.update);
router.delete('/:id', authorize('admin'), controller.remove);
module.exports = router;
