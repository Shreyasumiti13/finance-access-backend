const success = (res, message = 'Success', data = null, meta = undefined, status = 200) =>
  res.status(status).json({
    success: true,
    message,
    data,
    ...(meta ? { meta } : {}),
  });

module.exports = { success };
