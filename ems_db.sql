-- -----------------------------------------------------
-- EMS Database: ems_db
-- Full schema + sample data
-- -----------------------------------------------------

-- 1️⃣ Create Database
CREATE DATABASE IF NOT EXISTS ems_db;
USE ems_db;

-- 2️⃣ Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- 3️⃣ Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE NOT NULL
);

-- 4️⃣ Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    eventId INT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE
);

-- 5️⃣ Activity Logs Table
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    action VARCHAR(255) NOT NULL,
    entity VARCHAR(50) NOT NULL,
    entityId INT NOT NULL,
    userId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

;

-- 7️⃣ Sample Events
INSERT IGNORE INTO events (id, title, description, date)
VALUES 
(1, 'Music Concert', 'Live concert at city hall', '2025-12-01'),
(2, 'Tech Workshop', 'Workshop on AI and ML', '2025-11-15'),
(3, 'Art Exhibition', 'Modern art display', '2025-12-05');

-- 8️⃣ Sample Bookings
INSERT IGNORE INTO bookings (userId, eventId, status)
VALUES 
(1, 1, 'Confirmed'),
(2, 2, 'Pending'),
(3, 3, 'Confirmed');


-- 9️⃣ Sample Activity Logs
INSERT INTO activity_logs (action, entity, entityId, userId)
VALUES
('Created Event', 'events', 1, 1),
('Created Booking', 'bookings', 1, 1),
('Created Event', 'events', 2, 1),
('Created Booking', 'bookings', 2, 2),
('Created Event', 'events', 3, 1),
('Created Booking', 'bookings', 3, 3);

INSERT IGNORE INTO users (name, email, role, password)
VALUES 
('Admin', 'admin@example.com', 'admin', 'admin123'),
('User1', 'user1@example.com', 'user', 'user123'),
('User2', 'user2@example.com', 'user', 'user123');
