const router = require('express').Router();
const { getCart, addToCart, removeFromCart, updateQuantity, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getCart);
router.post('/add', addToCart);
router.post('/remove', removeFromCart);
router.put('/update', updateQuantity);
router.delete('/', clearCart);

module.exports = router;
