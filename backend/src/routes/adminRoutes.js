const router = require('express').Router();
const {
  createCashier, listCashiers, setCashierStatus, cashierShiftHistory, dashboardStats,
} = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.use(authMiddleware, roleMiddleware('admin')); // everything below is admin-only

router.get('/dashboard/stats', dashboardStats);

router.post('/cashiers', createCashier);
router.get('/cashiers', listCashiers);
router.put('/cashiers/:id/status', setCashierStatus);
router.get('/cashiers/:id/shifts', cashierShiftHistory);

module.exports = router;
