const authService = require('../services/authService');
const { success } = require('../utils/apiResponse');

const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.register(req.body);
    return success(res, 'User registered', { user, token }, undefined, 201);
  } catch (err) {
    return next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body);
    return success(res, 'Login successful', { user, token });
  } catch (err) {
    return next(err);
  }
};

module.exports = { register, login };
