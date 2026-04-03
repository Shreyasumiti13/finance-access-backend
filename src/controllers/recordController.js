const recordService = require('../services/recordService');
const { success } = require('../utils/apiResponse');

const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord({ ...req.body, createdBy: req.user._id });
    return success(res, 'Record created', record, undefined, 201);
  } catch (err) {
    return next(err);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const { data, meta } = await recordService.getRecords(req.query);
    return success(res, 'Records fetched', data, meta);
  } catch (err) {
    return next(err);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    delete updates.createdBy;
    const updated = await recordService.updateRecord(req.params.id, updates);
    return success(res, 'Record updated', updated);
  } catch (err) {
    return next(err);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await recordService.softDeleteRecord(req.params.id);
    return success(res, 'Record deleted');
  } catch (err) {
    return next(err);
  }
};

module.exports = { createRecord, getRecords, updateRecord, deleteRecord };
