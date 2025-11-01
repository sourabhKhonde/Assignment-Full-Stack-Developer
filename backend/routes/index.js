const express = require('express');
const config = require('../config');
const transactionRoutes = require('./transactionRoutes');
const HealthController = require('../controllers/HealthController');

const router = express.Router();

router.get('/health', HealthController.checkHealth);

router.use('/transactions', transactionRoutes);

module.exports = router;

