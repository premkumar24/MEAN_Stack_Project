var express = require('express');
var multer = require('multer');
const { getProductById, getAllProduct,addProduct,deleteProduct,updateProduct } = require('../Controllers/productController');
const { authMiddleware } = require('../Middleware/authMiddleware');
const { roleMiddleware } = require('../Middleware/roleMilddleware');
var router = express.Router();
var upload = multer();

router.get('/', getAllProduct);
router.get('/:id', authMiddleware, getProductById);
router.post('/addProduct', authMiddleware, roleMiddleware('admin'), upload.single('image'),addProduct);
router.delete('/:id',authMiddleware,roleMiddleware('admin'),deleteProduct);
router.put('/', authMiddleware, roleMiddleware('admin'), upload.single('image'),updateProduct);

module.exports = router;