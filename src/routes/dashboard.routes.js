const router = require('express').Router();
const dashboardController = require('../controllers/dashboardController');
const { authMiddleware } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');
const { Roles } = require('../utils/constants');

router.get('/', authMiddleware, roleMiddleware(Roles.VIEWER, Roles.ANALYST, Roles.ADMIN), dashboardController.getDashboard);

module.exports = router;
