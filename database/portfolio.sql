-- =====================================
-- Personal Portfolio Database
-- Developer: Naveen Kumar
-- Select your database BEFORE importing this file.
-- =====================================

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    technologies VARCHAR(255),
    project_link VARCHAR(500)
) DEFAULT CHARSET = utf8mb4;

-- Contacts Table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET = utf8mb4;

-- Sample Project Records (safe to import more than once)
INSERT INTO projects (title, description, technologies, project_link)
SELECT 'SmartRide',
    'College bus transport management system.',
    'Java, HTML, CSS',
    ''
WHERE NOT EXISTS (
    SELECT 1 FROM projects WHERE title = 'SmartRide'
);

INSERT INTO projects (title, description, technologies, project_link)
SELECT 'Inventory Management',
    'Inventory application using Java Collections.',
    'Java, Collections',
    ''
WHERE NOT EXISTS (
    SELECT 1 FROM projects WHERE title = 'Inventory Management'
);

INSERT INTO projects (title, description, technologies, project_link)
SELECT 'Student Management System',
    'Student record management application.',
    'Java, OOP',
    ''
WHERE NOT EXISTS (
    SELECT 1 FROM projects WHERE title = 'Student Management System'
);