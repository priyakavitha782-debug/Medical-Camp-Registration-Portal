/**
 * MySQL Database Configuration Structure (Level 1)
 *
 * This file prepares the configuration structure for connecting to MySQL
 * in future development levels. Actual database connections and queries
 * are intentionally not implemented in Level 1.
 */

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'medical_camp_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

export default dbConfig;
