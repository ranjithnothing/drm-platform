-- Disaster Management System Database Schema
-- Create Database
CREATE DATABASE IF NOT EXISTS disaster_management;
USE disaster_management;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role ENUM('user', 'admin', 'volunteer') DEFAULT 'user',
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Disaster Types Table
CREATE TABLE IF NOT EXISTS disaster_types (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  icon VARCHAR(50),
  preparedness_tips TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Disaster Zones Table (Risk Mapping)
CREATE TABLE IF NOT EXISTS disaster_zones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  disaster_type_id INT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  risk_level ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (disaster_type_id) REFERENCES disaster_types(id)
);

-- Disaster Reports Table
CREATE TABLE IF NOT EXISTS disaster_reports (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  disaster_type_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  location VARCHAR(255),
  status ENUM('pending', 'verified', 'resolved', 'closed') DEFAULT 'pending',
  severity ENUM('minor', 'moderate', 'severe', 'critical') DEFAULT 'moderate',
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (disaster_type_id) REFERENCES disaster_types(id)
);

-- Emergency Contacts Table
CREATE TABLE IF NOT EXISTS emergency_contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  type ENUM('hospital', 'police', 'fire', 'ambulance', 'shelter', 'relief_center') NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100),
  address VARCHAR(255),
  city VARCHAR(100),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relief Resources Table (Relief Camps, Materials, Volunteers)
CREATE TABLE IF NOT EXISTS relief_resources (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  type ENUM('camp', 'food', 'water', 'medical', 'shelter', 'clothing', 'volunteer') NOT NULL,
  quantity INT,
  location VARCHAR(255),
  city VARCHAR(100),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  contact_person VARCHAR(100),
  phone VARCHAR(20),
  status ENUM('active', 'inactive', 'depleted') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('alert', 'warning', 'info', 'success') DEFAULT 'info',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Alerts (Weather/Government Advisories) Table
CREATE TABLE IF NOT EXISTS alerts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  alert_type ENUM('weather', 'government', 'system') DEFAULT 'weather',
  severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
  affected_areas VARCHAR(500),
  source VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP
);

-- Donations Table
CREATE TABLE IF NOT EXISTS donations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  donor_id INT NOT NULL,
  resource_id INT,
  amount DECIMAL(10, 2),
  item_type VARCHAR(100),
  quantity INT,
  status ENUM('pending', 'received', 'distributed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (donor_id) REFERENCES users(id),
  FOREIGN KEY (resource_id) REFERENCES relief_resources(id)
);

-- Volunteers Table
CREATE TABLE IF NOT EXISTS volunteers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL UNIQUE,
  skills VARCHAR(255),
  availability VARCHAR(255),
  assigned_disaster_id INT,
  status ENUM('available', 'assigned', 'inactive') DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create Indexes for better performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_report_status ON disaster_reports(status);
CREATE INDEX idx_report_location ON disaster_reports(latitude, longitude);
CREATE INDEX idx_notification_user ON notifications(user_id);
CREATE INDEX idx_alert_active ON alerts(is_active);
CREATE INDEX idx_zone_disaster ON disaster_zones(disaster_type_id);
