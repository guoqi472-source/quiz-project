const express = require('express');
const { listUsers } = require('../controllers/users.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');

const router = express.Router();

router.get('/', requireAuth, requireAdmin, listUsers);

module.exports = router;
