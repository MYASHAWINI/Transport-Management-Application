const router = require('express').Router();
const { authenticate } = require('../middleware/auth');
const { getProfitAndLoss, getBuswiseDashboard, getComplianceAlerts } = require('../controllers/dashboardController');

router.use(authenticate);
router.get('/pnl', getProfitAndLoss);
router.get('/buswise', getBuswiseDashboard);
router.get('/alerts', getComplianceAlerts);
module.exports = router;
