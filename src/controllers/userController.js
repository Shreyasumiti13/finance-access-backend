const userService = require('../services/userService');
const { success } = require('../utils/apiResponse');

const listUsers = async (req, res, next) => {
  try {
    const { data, meta } = await userService.listUsers(req.query);
    return success(res, 'Users fetched', data, meta);
  } catch (err) {
    return next(err);
  }
};

const updateRole = async (req, res, next) => {
  try {
    const updated = await userService.assignRole({ userId: req.params.id, role: req.body.role });
    return success(res, 'Role updated', updated);
  } catch (err) {
    return next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const updated = await userService.setStatus({ userId: req.params.id, status: req.body.status });
    return success(res, 'Status updated', updated);
  } catch (err) {
    return next(err);
  }
};

module.exports = { listUsers, updateRole, updateStatus };
