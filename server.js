import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './auth.js';
import problemRoutes from './problems.js';
import submissionRoutes from './submissions.js';

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to allow cross-origin requests from your UI
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// 1. Serve static files from your built Vite frontend (the "dist" folder)
app.use(express.static('dist'));

// Initialize MySQL connection pool
const pool = mysql.createPool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Test database connection
pool.query('SELECT NOW() as now')
  .then(([rows]) => {
    console.log('Connected to MySQL Database at:', rows[0].now);
  })
  .catch((err) => {
    console.error('Error connecting to the database:', err.message);
  });

// Basic API Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'Back-end is running!' });
});

// Mount API Routes
app.use('/api/auth', authRoutes(pool));
app.use('/api/problems', problemRoutes(pool));
app.use('/api/submissions', submissionRoutes(pool));

// 2. Fallback route for React Router: Catch all non-API routes and return the React index.html
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});