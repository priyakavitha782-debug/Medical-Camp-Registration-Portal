/**
 * Server-side Admin Access Protection Middleware
 * Verifies the x-admin-key header against process.env.ADMIN_ACCESS_KEY.
 */
export function requireAdminAccess(req, res, next) {
  const configuredKey = process.env.ADMIN_ACCESS_KEY;
  const providedKey = req.headers['x-admin-key'];

  if (!configuredKey) {
    return res.status(500).json({
      success: false,
      message: 'Admin access is not configured on the server.',
    });
  }

  if (!providedKey || providedKey !== configuredKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Please provide a valid administrator access key.',
    });
  }

  return next();
}
