const router = require('express').Router();

// Lightweight API index for quick discovery
router.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Finance API endpoints',
    endpoints: [
      { method: 'POST', path: '/auth/register', auth: 'public' },
      { method: 'POST', path: '/auth/login', auth: 'public' },
      { method: 'GET', path: '/users', auth: 'Bearer (admin)' },
      { method: 'PATCH', path: '/users/:id/role', auth: 'Bearer (admin)' },
      { method: 'PATCH', path: '/users/:id/status', auth: 'Bearer (admin)' },
      { method: 'GET', path: '/records', auth: 'Bearer (analyst|admin)' },
      { method: 'POST', path: '/records', auth: 'Bearer (admin)' },
      { method: 'PATCH', path: '/records/:id', auth: 'Bearer (admin)' },
      { method: 'DELETE', path: '/records/:id', auth: 'Bearer (admin)' },
      { method: 'GET', path: '/dashboard', auth: 'Bearer (viewer|analyst|admin)' },
    ],
    auth: {
      header: 'Authorization: Bearer <token>',
      roles: {
        viewer: 'dashboard only',
        analyst: 'dashboard + read records',
        admin: 'full access',
      },
    },
    more: 'See README for payloads and filters',
  });
});

router.use('/auth', require('./auth.routes'));
router.use('/users', require('./user.routes'));
router.use('/records', require('./record.routes'));
router.use('/dashboard', require('./dashboard.routes'));

module.exports = router;
