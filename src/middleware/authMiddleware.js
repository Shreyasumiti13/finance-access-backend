const jwt = require('jsonwebtoken');
const { User } = require('../models/user.model');
const { ApiError } = require('../utils/errors');

const authMiddleware = async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Authorization token missing'));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || user.status !== 'active') {
      return next(new ApiError(401, 'Invalid or inactive user'));
    }
    req.user = user;
    return next();
  } catch (err) {
    return next(new ApiError(401, 'Token verification failed'));
  }
};

module.exports = { authMiddleware };
