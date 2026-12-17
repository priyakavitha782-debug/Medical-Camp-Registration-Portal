import { Router } from 'express';
import registrationRoutes from './registration.routes.js';
import adminRoutes from './admin.routes.js';
import { testDatabaseConnection } from '../config/db.js';

const router = Router();

/**
 * Base Health Endpoint
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    project: 'Medical Camp Registration Portal',
    organization: 'Sysslan IT Solutions',
    phase: 'Level 3 - Registration Functionality',
  });
});

/**
 * MySQL Database Connection Test Endpoint
 */
router.get('/db-test', async (req, res) => {
  try {
    const result = await testDatabaseConnection();
    return res.status(200).json({
      success: true,
      message: 'Connected to MySQL database successfully.',
      ...result,
    });
  } catch (error) {
    console.error('MySQL connection test failed:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to connect to MySQL database.',
      error: error.message,
    });
  }
});

/**
 * Level 3 Registration Endpoint (In-memory handling; MySQL in Level 4)
 */
router.use('/registrations', registrationRoutes);
router.use('/admin', adminRoutes);

export default router;
