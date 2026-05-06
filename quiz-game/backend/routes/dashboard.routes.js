const express = require('express');
const { getDashboardInfo } = require('../controllers/dashboard.controller');

const router = express.Router();

router.get('/', getDashboardInfo);

module.exports = router;
