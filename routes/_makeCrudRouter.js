const router = require('express').Router;
const { authenticate, authorize } = require('../middleware/auth');

// writeRoles: which roles may create/update/delete; everyone authenticated can read
function makeCrudRouter(controller, writeRoles = ['admin', 'manager']) {
  const r = router();
  r.use(authenticate);
  r.get('/', controller.getAll);
  r.get('/:id', controller.getOne);
  r.post('/', authorize(...writeRoles), controller.create);
  r.put('/:id', authorize(...writeRoles), controller.update);
  r.delete('/:id', authorize('admin'), controller.remove);
  return r;
}
module.exports = makeCrudRouter;
