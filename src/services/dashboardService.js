const { Record } = require('../models/record.model');

const totals = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
      },
    },
  ]);

  const income = result.find((r) => r._id === 'income')?.total || 0;
  const expense = result.find((r) => r._id === 'expense')?.total || 0;
  return { income, expense, net: income - expense };
};

const categoryTotals = async () =>
  Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$category',
        income: {
          $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
        },
        expense: {
          $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
        },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { total: -1 } },
  ]);

const monthlySummary = async () =>
  Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { year: { $year: '$date' }, month: { $month: '$date' }, type: '$type' },
        total: { $sum: '$amount' },
      },
    },
    {
      $project: {
        year: '$_id.year',
        month: '$_id.month',
        type: '$_id.type',
        total: 1,
        _id: 0,
      },
    },
    { $sort: { year: -1, month: -1, type: 1 } },
  ]);

const recentActivity = async () =>
  Record.find({ isDeleted: false })
    .populate('createdBy', 'name email role')
    .sort({ date: -1 })
    .limit(5);

const dashboardData = async () => {
  const [totalsData, categoryData, monthlyData, recent] = await Promise.all([
    totals(),
    categoryTotals(),
    monthlySummary(),
    recentActivity(),
  ]);

  return { totals: totalsData, categories: categoryData, monthly: monthlyData, recent };
};

module.exports = { totals, categoryTotals, monthlySummary, recentActivity, dashboardData };
