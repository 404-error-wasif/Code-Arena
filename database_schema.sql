-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    institution VARCHAR(150),
    country VARCHAR(100),
    primary_language VARCHAR(50),
    rating INT DEFAULT 1500,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Problems Table
CREATE TABLE problems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    input_format TEXT,
    output_format TEXT,
    time_limit_ms INT DEFAULT 1000,
    memory_limit_mb INT DEFAULT 256,
    difficulty VARCHAR(50),
    tags JSON 
);

-- Submissions Table
CREATE TABLE submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    problem_id INT,
    language VARCHAR(50) NOT NULL,
    code_content TEXT NOT NULL,
    verdict VARCHAR(50) DEFAULT 'In Queue',
    execution_time_ms INT,
    memory_used_mb INT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
);

-- Indexes for faster lookups
CREATE INDEX idx_submissions_user_id ON submissions(user_id);