const { User } = require('../models/user.model');
const { ApiError } = require('../utils/errors');

const listUsers = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    User.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
    User.countDocuments(),
  ]);
  return {
    data: data.map((u) => u.toJSON()),
    meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  };
};

const assignRole = async ({ userId, role }) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'User not found');
  user.role = role;
  await user.save();
  return user.toJSON();
};

const setStatus = async ({ userId, status }) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'User not found');
  user.status = status;
  await user.save();
  return user.toJSON();
};

module.exports = { listUsers, assignRole, setStatus };
