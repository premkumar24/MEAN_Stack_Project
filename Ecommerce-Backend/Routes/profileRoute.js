var express = require('express');
const { updateProfile, getProfile } = require('../Controllers/profileController');
var router = express.Router();
const { authMiddleware } = require('../Middleware/authMiddleware');

router.post('/', authMiddleware, updateProfile);
router.get('/', authMiddleware, getProfile);

module.exports = router;