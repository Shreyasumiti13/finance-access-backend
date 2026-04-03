const jwt = require('jsonwebtoken');
const { User } = require('../models/user.model');
const { ApiError } = require('../utils/errors');

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'Email already registered');
  }
  const user = await User.create({ name, email, password, role });
  const token = generateToken(user);
  return { user: user.toJSON(), token };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }
  if (user.status !== 'active') {
    throw new ApiError(403, 'User is inactive');
  }
  const token = generateToken(user);
  return { user: user.toJSON(), token };
};

module.exports = { register, login };
