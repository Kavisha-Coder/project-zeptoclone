const router = require('express').Router();
const { getProducts, getProductById, getSections } = require('../controllers/productController');

router.get('/', getProducts);
router.get('/sections', getSections);
router.get('/:id', getProductById);

module.exports = router;
