const express = require('express');
const {createAdmin} = require("../controllers/admin.controller");
const {verifyToken} = require("../middlewares/VerifyToken");
const {isAdmin} = require("../middlewares/isAdmin");
const router = express.Router();

router.post("/create-admin", verifyToken, isAdmin, createAdmin);

module.exports = router;