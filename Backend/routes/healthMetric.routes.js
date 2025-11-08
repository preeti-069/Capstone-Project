const express = require('express');
const router = express.Router();
const { createMetric, getMetrics } = require('../controllers/healthMetric.controller');
const { getTodayMetric } = require('../controllers/healthMetric.controller');
const { verifyToken } = require('../middlewares/VerifyToken');

router.post('/', verifyToken, createMetric);
router.get('/', verifyToken, getMetrics);
router.get('/today', verifyToken, getTodayMetric);

module.exports = router;