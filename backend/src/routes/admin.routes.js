import { Router } from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import { requireAdminAccess } from '../middleware/adminAuth.js';

const router = Router();

// Protect all /api/admin routes
router.use(requireAdminAccess);

/**
 * GET /api/admin/overview
 * Returns dashboard statistics and recent registrations from MySQL.
 */
router.get('/overview', async (req, res) => {
  try {
    const [[regCountRow]] = await pool.query(
      'SELECT COUNT(*) AS totalRegistrations FROM registrations'
    );
    const [[campCountRow]] = await pool.query(
      'SELECT COUNT(*) AS totalCamps FROM medical_camps'
    );
    const [recentRegistrations] = await pool.query(
      `SELECT
        r.id,
        u.name AS participantName,
        u.email,
        u.phone AS contactNumber,
        c.id AS campId,
        c.camp_name AS campName,
        r.registration_date AS registrationDate,
        r.status
      FROM registrations r
      INNER JOIN users u ON r.user_id = u.id
      INNER JOIN medical_camps c ON r.camp_id = c.id
      ORDER BY r.registration_date DESC, r.id DESC
      LIMIT 5`
    );

    return res.status(200).json({
      success: true,
      stats: {
        totalRegistrations: regCountRow.totalRegistrations,
        totalCamps: campCountRow.totalCamps,
      },
      recentRegistrations,
    });
  } catch (error) {
    console.error('Admin overview error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to load dashboard overview from the database.',
    });
  }
});

/**
 * GET /api/admin/camps
 * Returns all medical camps from MySQL `medical_camps`.
 */
router.get('/camps', async (req, res) => {
  try {
    const [camps] = await pool.query(
      'SELECT id, camp_name AS campName, location, camp_date AS campDate, description FROM medical_camps ORDER BY camp_date ASC, id ASC'
    );
    return res.status(200).json({ success: true, camps });
  } catch (error) {
    console.error('Admin camps error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to load medical camps from the database.',
    });
  }
});

/**
 * GET /api/admin/participants
 * Retrieves participants from MySQL with optional search, campId filter, and sort.
 */
router.get('/participants', async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const campId = req.query.campId ? Number(req.query.campId) : null;
    const sort = req.query.sort === 'oldest' ? 'ASC' : 'DESC';

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(u.name LIKE ? OR u.phone LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    if (campId && Number.isInteger(campId) && campId > 0) {
      conditions.push('r.camp_id = ?');
      params.push(campId);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [participants] = await pool.query(
      `SELECT
        r.id,
        u.id AS userId,
        u.name AS participantName,
        u.email,
        u.phone AS contactNumber,
        c.id AS campId,
        c.camp_name AS campName,
        c.camp_date AS campDate,
        c.location AS campLocation,
        r.registration_date AS registrationDate,
        r.status
      FROM registrations r
      INNER JOIN users u ON r.user_id = u.id
      INNER JOIN medical_camps c ON r.camp_id = c.id
      ${whereClause}
      ORDER BY r.registration_date ${sort}, r.id ${sort}`,
      params
    );

    return res.status(200).json({ success: true, participants });
  } catch (error) {
    console.error('Admin participants fetch error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve participant registrations from the database.',
    });
  }
});

/**
 * POST /api/admin/participants
 * Creates a new participant registration in MySQL.
 */
router.post('/participants', async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
    const campId = Number(req.body.campId);

    const errors = {};
    if (!name || name.length < 2) errors.name = 'Please enter a valid participant name.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!Number.isInteger(campId) || campId <= 0) {
      errors.campId = 'Please select a valid medical camp.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors,
      });
    }

    const [camps] = await connection.query(
      'SELECT id FROM medical_camps WHERE id = ? LIMIT 1',
      [campId]
    );
    if (camps.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Selected medical camp was not found.',
      });
    }

    await connection.beginTransaction();

    let userId;
    const [existingUsers] = await connection.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );

    if (existingUsers.length > 0) {
      userId = existingUsers[0].id;
    } else {
      const tempHash = await bcrypt.hash(`CampUser@${Date.now()}`, 10);
      const [userInsert] = await connection.query(
        'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        [name, email, phone, tempHash, 'PATIENT']
      );
      userId = userInsert.insertId;
    }

    const [regInsert] = await connection.query(
      'INSERT INTO registrations (user_id, camp_id, status) VALUES (?, ?, ?)',
      [userId, campId, 'REGISTERED']
    );

    await connection.commit();

    const [[created]] = await connection.query(
      `SELECT
        r.id,
        u.id AS userId,
        u.name AS participantName,
        u.email,
        u.phone AS contactNumber,
        c.id AS campId,
        c.camp_name AS campName,
        r.registration_date AS registrationDate,
        r.status
      FROM registrations r
      INNER JOIN users u ON r.user_id = u.id
      INNER JOIN medical_camps c ON r.camp_id = c.id
      WHERE r.id = ?`,
      [regInsert.insertId]
    );

    return res.status(201).json({
      success: true,
      message: 'Participant registration created successfully.',
      participant: created,
    });
  } catch (error) {
    await connection.rollback();
    console.error('Admin create participant error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to create participant registration.',
    });
  } finally {
    connection.release();
  }
});

/**
 * PUT /api/admin/participants/:id
 * Updates participant name, phone, medical camp, and status in MySQL.
 */
router.put('/participants/:id', async (req, res) => {
  const registrationId = Number(req.params.id);
  if (!Number.isInteger(registrationId) || registrationId <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid registration ID.',
    });
  }

  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const campId = Number(req.body.campId);
  const status = typeof req.body.status === 'string' ? req.body.status.trim() : 'REGISTERED';

  const errors = {};
  if (!name || name.length < 2) errors.name = 'Please enter a valid participant name.';
  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!Number.isInteger(campId) || campId <= 0) {
    errors.campId = 'Please select a valid medical camp.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields.',
      errors,
    });
  }

  const connection = await pool.getConnection();
  try {
    const [existing] = await connection.query(
      'SELECT id, user_id FROM registrations WHERE id = ? LIMIT 1',
      [registrationId]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Registration record not found.',
      });
    }

    await connection.beginTransaction();

    await connection.query('UPDATE users SET name = ?, phone = ? WHERE id = ?', [
      name,
      phone,
      existing[0].user_id,
    ]);

    await connection.query(
      'UPDATE registrations SET camp_id = ?, status = ? WHERE id = ?',
      [campId, status, registrationId]
    );

    await connection.commit();

    const [[updated]] = await connection.query(
      `SELECT
        r.id,
        u.id AS userId,
        u.name AS participantName,
        u.email,
        u.phone AS contactNumber,
        c.id AS campId,
        c.camp_name AS campName,
        r.registration_date AS registrationDate,
        r.status
      FROM registrations r
      INNER JOIN users u ON r.user_id = u.id
      INNER JOIN medical_camps c ON r.camp_id = c.id
      WHERE r.id = ?`,
      [registrationId]
    );

    return res.status(200).json({
      success: true,
      message: 'Participant details updated successfully.',
      participant: updated,
    });
  } catch (error) {
    await connection.rollback();
    console.error('Admin update participant error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to update participant details.',
    });
  } finally {
    connection.release();
  }
});

/**
 * DELETE /api/admin/participants/:id
 * Deletes a registration record from MySQL.
 */
router.delete('/participants/:id', async (req, res) => {
  const registrationId = Number(req.params.id);
  if (!Number.isInteger(registrationId) || registrationId <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid registration ID.',
    });
  }

  try {
    const [result] = await pool.query('DELETE FROM registrations WHERE id = ?', [
      registrationId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Registration record not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Participant registration deleted successfully.',
    });
  } catch (error) {
    console.error('Admin delete participant error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to delete participant registration.',
    });
  }
});

export default router;
