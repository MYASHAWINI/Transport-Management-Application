const router = require('express').Router();
const { authenticate, authorize } = require('../middleware/auth');
const controller = require('../controllers/documentController');

router.use(authenticate);
router.get('/expiring', controller.getExpiringSoon);
router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', authorize('admin', 'manager'), controller.create);
router.put('/:id', authorize('admin', 'manager'), controller.update);
router.delete('/:id', authorize('admin'), controller.remove);
module.exports = router;
