const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Database connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bd',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Quiz results endpoint
app.post('/api/save-quiz-result', async (req, res) => {
  try {
    const { email, score, total_questions, quiz_type } = req.body;
    
    // Input validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const [result] = await pool.execute(
      'INSERT INTO quiz_results (email, score, total_questions, quiz_type) VALUES (?, ?, ?, ?)',
      [email, score, total_questions, quiz_type]
    );
    
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error saving quiz results:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});