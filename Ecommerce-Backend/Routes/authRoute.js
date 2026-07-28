var express = require('express');
const { login, register } = require('../Controllers/authController');
var router = express.Router();
console.log("@@authroutes");
router.post("/login", login);
router.post("/register", register);

module.exports = router;