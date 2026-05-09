import express from 'express';

export default function(pool) {
  const router = express.Router();

  // Submit code to the Online Judge
  router.post('/', async (req, res) => {
    const { userId, problemId, language, codeContent } = req.body;

    try {
      // 1. Save submission to DB with 'In Queue' status
      const [result] = await pool.query(
        'INSERT INTO submissions (user_id, problem_id, language, code_content) VALUES (?, ?, ?, ?)',
        [userId, problemId, language, codeContent]
      );
      const [submission] = await pool.query('SELECT id, verdict, submitted_at FROM submissions WHERE id = ?', [result.insertId]);

      // NOTE: In a real environment, you would push the submission.rows[0].id to a Message Queue (like RabbitMQ or Redis) 
      // here so a worker node can safely compile and test the code against hidden test cases.

      res.status(201).json({ message: 'Code submitted successfully', submission: submission[0] });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // Get Submissions for the Status Page
  router.get('/', async (req, res) => {
    try {
      // Using JOIN to get the username and problem title along with the submission details
      const query = `
        SELECT s.id, u.username, p.title as problem_name, s.language, s.verdict, s.execution_time_ms, s.memory_used_mb, s.submitted_at 
        FROM submissions s JOIN users u ON s.user_id = u.id JOIN problems p ON s.problem_id = p.id ORDER BY s.submitted_at DESC LIMIT 50
      `;
      const [statuses] = await pool.query(query);
      res.json(statuses);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  return router;
};