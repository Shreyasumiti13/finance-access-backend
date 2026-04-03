const { body, query } = require('express-validator');
const { RecordType } = require('../utils/constants');

const createRecordRules = [
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be positive'),
  body('type').isIn(Object.values(RecordType)).withMessage('Type must be income or expense'),
  body('category').isString().notEmpty().withMessage('Category is required'),
  body('date').isISO8601().toDate().withMessage('Valid date required'),
  body('description').optional().isString(),
];

const updateRecordRules = [
  body('amount').optional().isFloat({ min: 0 }),
  body('type').optional().isIn(Object.values(RecordType)),
  body('category').optional().isString(),
  body('date').optional().isISO8601().toDate(),
  body('description').optional().isString(),
];

const listQueryRules = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('category').optional().isString(),
  query('type').optional().isIn(Object.values(RecordType)),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
];

module.exports = { createRecordRules, updateRecordRules, listQueryRules };
