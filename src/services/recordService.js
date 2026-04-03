const { Record } = require('../models/record.model');
const { ApiError } = require('../utils/errors');

const buildFilter = ({ category, type, startDate, endDate }) => {
  const filter = { isDeleted: false };
  if (category) filter.category = category;
  if (type) filter.type = type;

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  return filter;
};

const createRecord = async (payload) => {
  const record = await Record.create(payload);
  return record;
};

const getRecords = async (query) => {
  const { page = 1, limit = 10, category, type, startDate, endDate } = query;
  const skip = (page - 1) * limit;

  const filter = buildFilter({ category, type, startDate, endDate });

  const [data, total] = await Promise.all([
    Record.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Record.countDocuments(filter),
  ]);

  return {
    data,
    meta: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) || 1 },
  };
};

const updateRecord = async (id, updates) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new ApiError(404, 'Record not found');

  Object.assign(record, updates);
  await record.save();
  return record;
};

const softDeleteRecord = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new ApiError(404, 'Record not found');
  record.isDeleted = true;
  record.deletedAt = new Date();
  await record.save();
  return true;
};

module.exports = { createRecord, getRecords, updateRecord, softDeleteRecord };
