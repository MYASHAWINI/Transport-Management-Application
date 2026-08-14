const router = require('express').Router();
const { authenticate, authorize } = require('../middleware/auth');
const controller = require('../controllers/attendanceController');

router.use(authenticate);
router.get('/date/:date', controller.getByDate);
router.post('/bulk', authorize('admin', 'manager'), controller.markBulk);
router.get('/', controller.getAll);
router.post('/', authorize('admin', 'manager'), controller.create);
router.put('/:id', authorize('admin', 'manager'), controller.update);
router.delete('/:id', authorize('admin'), controller.remove);
module.exports = router;
