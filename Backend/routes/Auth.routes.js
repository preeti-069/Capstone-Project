const express = require('express');
const {signin,signup} = require("../controllers/auth.controller");
const { profile } = require("../controllers/auth.controller");
const { verifyToken } = require('../middlewares/VerifyToken');
const { logout } = require("../controllers/auth.controller");
const router = express.Router();

router.get("/profile", verifyToken, profile);
router.post('/signup',signup);
router.post('/signin',signin);
router.post("/logout", logout);


module.exports = router;