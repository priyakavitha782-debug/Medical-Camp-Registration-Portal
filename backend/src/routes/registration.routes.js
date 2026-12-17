import { Router } from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import { validateRegistrationPayload } from '../utils/validateRegistration.js';

const router = Router();
const SALT_ROUNDS = 10;

/**
 * POST /api/registrations
 * Registers a new patient in the existing MySQL `users` table
 * with a bcrypt-hashed password and default role `PATIENT`.
 */
router.post('/', async (req, res) => {
  try {
    const { isValid, errors, sanitizedData } = validateRegistrationPayload(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted registration fields.',
        errors,
      });
    }

    const { name, email, phone, password } = sanitizedData;

    // Prevent duplicate email registration using a parameterized query
    const [existingUsers] = await pool.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email is already registered.',
        errors: {
          email: 'This email address is already registered.',
        },
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const [insertResult] = await pool.query(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, 'PATIENT']
    );

    return res.status(201).json({
      success: true,
      message: 'Your patient registration has been completed successfully.',
      user: {
        id: insertResult.insertId,
        name,
        email,
        phone,
        role: 'PATIENT',
      },
    });
  } catch (error) {
    console.error('Patient registration error:', error);
    return res.status(500).json({
      success: false,
      message: 'An unexpected server error occurred. Please try again later.',
    });
  }
});

export default router;
