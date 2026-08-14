const { Op, fn, col, literal } = require('sequelize');
const { DailyCollection, DieselEntry, Expense, Bus, RoadTax, BusDocument } = require('../models');

function dateRangeFromQuery(req) {
  const { from, to } = req.query;
  const today = new Date();
  const defaultFrom = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().slice(0, 10);
  const defaultTo = today.toISOString().slice(0, 10);
  return { from: from || defaultFrom, to: to || defaultTo };
}

// Requirement 5: Net income (P&L) = total collection - (diesel + expenses + road tax + doc costs)
exports.getProfitAndLoss = async (req, res, next) => {
  try {
    const { from, to } = dateRangeFromQuery(req);
    const { busId } = req.query;
    const busFilter = busId ? { busId } : {};

    const [collectionRes] = await DailyCollection.findAll({
      attributes: [
        [fn('SUM', col('cashCollection')), 'cash'],
        [fn('SUM', col('onlineCollection')), 'online']
      ],
      where: { date: { [Op.between]: [from, to] }, ...busFilter },
      raw: true
    });

    const [dieselRes] = await DieselEntry.findAll({
      attributes: [[fn('SUM', col('totalCost')), 'total']],
      where: { date: { [Op.between]: [from, to] }, ...busFilter },
      raw: true
    });

    const [expenseRes] = await Expense.findAll({
      attributes: [[fn('SUM', col('amount')), 'total']],
      where: { date: { [Op.between]: [from, to] }, ...busFilter },
      raw: true
    });

    const totalCollection = parseFloat(collectionRes.cash || 0) + parseFloat(collectionRes.online || 0);
    const totalDiesel = parseFloat(dieselRes.total || 0);
    const totalExpense = parseFloat(expenseRes.total || 0);
    const totalCost = totalDiesel + totalExpense;
    const netIncome = totalCollection - totalCost;

    res.json({
      period: { from, to },
      revenue: { totalCollection },
      costs: { diesel: totalDiesel, mechanicalExpenses: totalExpense, totalCost },
      netIncome,
      profitMargin: totalCollection ? ((netIncome / totalCollection) * 100).toFixed(2) : '0.00'
    });
  } catch (err) { next(err); }
};

// Requirement 6: Overall dashboard - buswise summary
exports.getBuswiseDashboard = async (req, res, next) => {
  try {
    const { from, to } = dateRangeFromQuery(req);
    const buses = await Bus.findAll({ raw: true });

    const results = await Promise.all(buses.map(async (bus) => {
      const [collectionRes] = await DailyCollection.findAll({
        attributes: [
          [fn('SUM', col('cashCollection')), 'cash'],
          [fn('SUM', col('onlineCollection')), 'online']
        ],
        where: { busId: bus.id, date: { [Op.between]: [from, to] } },
        raw: true
      });
      const [dieselRes] = await DieselEntry.findAll({
        attributes: [[fn('SUM', col('totalCost')), 'total']],
        where: { busId: bus.id, date: { [Op.between]: [from, to] } },
        raw: true
      });
      const [expenseRes] = await Expense.findAll({
        attributes: [[fn('SUM', col('amount')), 'total']],
        where: { busId: bus.id, date: { [Op.between]: [from, to] } },
        raw: true
      });

      const totalCollection = parseFloat(collectionRes.cash || 0) + parseFloat(collectionRes.online || 0);
      const totalCost = parseFloat(dieselRes.total || 0) + parseFloat(expenseRes.total || 0);

      return {
        busId: bus.id,
        busNumber: bus.busNumber,
        routeName: bus.routeName,
        status: bus.status,
        totalCollection,
        totalCost,
        netIncome: totalCollection - totalCost
      };
    }));

    res.json({ period: { from, to }, buses: results });
  } catch (err) { next(err); }
};

// Compliance widget for requirement 8 & 9 shown on the dashboard
exports.getComplianceAlerts = async (req, res, next) => {
  try {
    const days = 30;
    const today = new Date();
    const future = new Date();
    future.setDate(today.getDate() + days);
    const range = [today.toISOString().slice(0, 10), future.toISOString().slice(0, 10)];

    const expiringDocs = await BusDocument.findAll({ where: { expiryDate: { [Op.between]: range } }, include: [Bus] });
    const expiringRoadTax = await RoadTax.findAll({ where: { validTill: { [Op.between]: range } }, include: [Bus] });

    res.json({ expiringDocs, expiringRoadTax });
  } catch (err) { next(err); }
};
