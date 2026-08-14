// Generic CRUD factory reused by every module (collection, diesel, expense,
// road tax, documents, tour bookings, attendance) to avoid repeating
// boilerplate create/read/update/delete logic across 9+ modules.
function crudFactory(Model, options = {}) {
  const { defaultOrder = [['id', 'DESC']], searchableDateField = 'date' } = options;

  return {
    async create(req, res, next) {
      try {
        const record = await Model.create(req.body);
        res.status(201).json(record);
      } catch (err) { next(err); }
    },

    async getAll(req, res, next) {
      try {
        const where = {};
        const { busId, from, to, page = 1, limit = 50 } = req.query;
        if (busId) where.busId = busId;
        if (from && to && Model.rawAttributes[searchableDateField]) {
          const { Op } = require('sequelize');
          where[searchableDateField] = { [Op.between]: [from, to] };
        }
        const offset = (parseInt(page) - 1) * parseInt(limit);
        const { rows, count } = await Model.findAndCountAll({
          where, order: defaultOrder, limit: parseInt(limit), offset
        });
        res.json({ data: rows, total: count, page: parseInt(page), limit: parseInt(limit) });
      } catch (err) { next(err); }
    },

    async getOne(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id);
        if (!record) return res.status(404).json({ message: 'Not found' });
        res.json(record);
      } catch (err) { next(err); }
    },

    async update(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id);
        if (!record) return res.status(404).json({ message: 'Not found' });
        await record.update(req.body);
        res.json(record);
      } catch (err) { next(err); }
    },

    async remove(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id);
        if (!record) return res.status(404).json({ message: 'Not found' });
        await record.destroy();
        res.json({ message: 'Deleted successfully' });
      } catch (err) { next(err); }
    }
  };
}

module.exports = crudFactory;
