const router = require('express').Router();
const recordController = require('../controllers/recordController');
const { authMiddleware } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');
const { validate } = require('../middleware/validate');
const { createRecordRules, updateRecordRules, listQueryRules } = require('../validators/recordValidator');
const { Roles } = require('../utils/constants');

// All record routes require authentication
router.use(authMiddleware);

router.get('/', roleMiddleware(Roles.ANALYST, Roles.ADMIN), listQueryRules, validate, recordController.getRecords);
router.post('/', roleMiddleware(Roles.ADMIN), createRecordRules, validate, recordController.createRecord);
router.patch('/:id', roleMiddleware(Roles.ADMIN), updateRecordRules, validate, recordController.updateRecord);
router.delete('/:id', roleMiddleware(Roles.ADMIN), recordController.deleteRecord);

module.exports = router;
