const router = require('express').Router();
const userController = require('../controllers/userController');
const { authMiddleware } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');
const { validate } = require('../middleware/validate');
const { roleRules, statusRules } = require('../validators/authValidator');
const { Roles } = require('../utils/constants');

router.use(authMiddleware, roleMiddleware(Roles.ADMIN));

router.get('/', userController.listUsers);
router.patch('/:id/role', roleRules, validate, userController.updateRole);
router.patch('/:id/status', statusRules, validate, userController.updateStatus);

module.exports = router;
