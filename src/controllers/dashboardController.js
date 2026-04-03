const dashboardService = require('../services/dashboardService');
const { success } = require('../utils/apiResponse');

const getDashboard = async (_req, res, next) => {
  try {
    const data = await dashboardService.dashboardData();
    return success(res, 'Dashboard data', data);
  } catch (err) {
    return next(err);
  }
};

module.exports = { getDashboard };
