import express from 'express';

export default function(pool) {
  const router = express.Router();

  // Get all problems (Problem Archive Page)
  router.get('/', async (req, res) => {
    try {
      // Fetch problems, only returning metadata (not full descriptions to save bandwidth)
      const [problems] = await pool.query('SELECT id, title, difficulty, tags FROM problems ORDER BY id ASC');
      res.json(problems);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // Get single problem by ID (Problem Statement Page)
  router.get('/:id', async (req, res) => {
    try {
      const [problems] = await pool.query('SELECT * FROM problems WHERE id = ?', [req.params.id]);
      if (problems.length === 0) {
        return res.status(404).json({ error: 'Problem not found' });
      }
      res.json(problems[0]);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });

  return router;
};