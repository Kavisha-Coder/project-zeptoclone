const router = require('express').Router();
const { createOrder, getOrderById, getUserOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/', createOrder);
router.get('/my-orders', getUserOrders);
router.get('/:id', getOrderById);

module.exports = router;
