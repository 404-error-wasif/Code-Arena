import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default function(pool) {
  const router = express.Router();

  // Registration Endpoint
  router.post('/register', async (req, res) => {
    const { username, email, password, institution, country, primaryLanguage } = req.body;
    
    try {
      // Check if user exists
      const [existingUsers] = await pool.query('SELECT * FROM users WHERE email = ? OR username = ?', [email, username]);
      if (existingUsers.length > 0) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      // Insert user
      const [result] = await pool.query(
        'INSERT INTO users (username, email, password_hash, institution, country, primary_language) VALUES (?, ?, ?, ?, ?, ?)',
        [username, email, passwordHash, institution, country, primaryLanguage]
      );
      const [newUser] = await pool.query('SELECT id, username, email, rating FROM users WHERE id = ?', [result.insertId]);

      res.status(201).json({ message: 'User registered successfully', user: newUser[0] });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // Login Endpoint
  router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
      const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
      if (users.length === 0) {
        return res.status(400).json({ error: 'Invalid Credentials' });
      }

      const user = users[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) return res.status(400).json({ error: 'Invalid Credentials' });

      // Generate Token
      const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1d' });
      res.json({ token, user: { id: user.id, username: user.username, rating: user.rating } });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  return router;
};