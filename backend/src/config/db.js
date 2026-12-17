import mysql from 'mysql2/promise';
import dbConfig from './db.config.js';

/**
 * MySQL Connection Pool using mysql2/promise
 * Connects to the existing XAMPP MySQL database (medical_camp_db).
 */
const pool = mysql.createPool(dbConfig);

/**
 * Tests the MySQL connection and verifies existing tables without modifying schema.
 */
export async function testDatabaseConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    const [rows] = await connection.query('SHOW TABLES');
    const tableKey = rows.length > 0 ? Object.keys(rows[0])[0] : null;
    const tables = tableKey ? rows.map((row) => row[tableKey]) : [];
    return {
      connected: true,
      database: dbConfig.database,
      host: dbConfig.host,
      port: dbConfig.port,
      tables,
    };
  } finally {
    connection.release();
  }
}

export default pool;
