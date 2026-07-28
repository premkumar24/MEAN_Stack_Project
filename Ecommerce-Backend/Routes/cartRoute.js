var express = require('express');
const { getCartByUser, addToCart, removeCart } = require('../Controllers/cartController');
const { authMiddleware } = require('../Middleware/authMiddleware');
var router = express.Router();

router.get('/:id', authMiddleware, getCartByUser);
router.post('/', authMiddleware, addToCart);
router.delete('/', authMiddleware, removeCart);

module.exports = router;