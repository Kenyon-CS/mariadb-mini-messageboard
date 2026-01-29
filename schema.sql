-- Mini messageboard schema (users + posts)
-- Safe to run multiple times.

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Seed users (only if empty)
INSERT INTO users (name, email)
SELECT * FROM (
  SELECT 'Alice' AS name, 'alice@kenyon.edu' AS email
  UNION ALL
  SELECT 'Bob', 'bob@kenyon.edu'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM users);

-- Seed posts (only if empty)
INSERT INTO posts (user_id, content)
SELECT * FROM (
  SELECT 1 AS user_id, 'Hello, world!' AS content
  UNION ALL SELECT 1, 'Databases are neat'
  UNION ALL SELECT 1, 'SQL beats text files'
  UNION ALL SELECT 2, 'My first post'
  UNION ALL SELECT 2, 'I like Node.js'
  UNION ALL SELECT 2, 'JOINs are powerful'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM posts);
