const { body } = require('express-validator');
const { roles, statuses } = require('../models/user.model');

const registerRules = [
  body('name').isString().isLength({ min: 2 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
  body('role').optional().isIn(roles).withMessage('Invalid role'),
];

const loginRules = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const roleRules = [body('role').isIn(roles).withMessage('Invalid role')];

const statusRules = [body('status').isIn(statuses).withMessage('Invalid status')];

module.exports = { registerRules, loginRules, roleRules, statusRules };
