-- ============================================================================
-- Medical Camp Registration Portal - MySQL Schema (Level 5 Reference)
-- Organization: Sysslan IT Solutions
-- Database: medical_camp_db
-- ============================================================================

CREATE DATABASE IF NOT EXISTS medical_camp_db;
USE medical_camp_db;

CREATE TABLE IF NOT EXISTS users (
  id INT(11) NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(15) DEFAULT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('PATIENT', 'DOCTOR', 'ADMIN') DEFAULT 'PATIENT',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY email (email)
);

CREATE TABLE IF NOT EXISTS medical_camps (
  id INT(11) NOT NULL AUTO_INCREMENT,
  camp_name VARCHAR(150) NOT NULL,
  location VARCHAR(255) NOT NULL,
  camp_date DATE NOT NULL,
  description TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS registrations (
  id INT(11) NOT NULL AUTO_INCREMENT,
  user_id INT(11) NOT NULL,
  camp_id INT(11) NOT NULL,
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(30) DEFAULT 'REGISTERED',
  PRIMARY KEY (id),
  KEY user_id (user_id),
  KEY camp_id (camp_id),
  CONSTRAINT registrations_ibfk_1 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT registrations_ibfk_2 FOREIGN KEY (camp_id) REFERENCES medical_camps (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS appointments (
  id INT(11) NOT NULL AUTO_INCREMENT,
  registration_id INT(11) DEFAULT NULL,
  doctor_name VARCHAR(100) DEFAULT NULL,
  appointment_time TIME DEFAULT NULL,
  notes TEXT DEFAULT NULL,
  PRIMARY KEY (id)
);
