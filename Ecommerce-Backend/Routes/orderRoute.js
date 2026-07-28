var express = require('express');
var { authMiddleware } = require('../Middleware/authMiddleware');
var { getOrderById, addOrder } = require('../Controllers/orderController');
var router = express.Router();

router.get("/:id", authMiddleware, getOrderById);
router.post("/", authMiddleware, addOrder);

module.exports = router;