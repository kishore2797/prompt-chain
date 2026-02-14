import { Router } from 'express';
import { runChain } from '../core/executor.js';

const router = Router();
const history = [];

router.post('/run', async (req, res) => {
  const { input, steps } = req.body;
  if (!steps || !Array.isArray(steps)) {
    return res.status(400).json({ error: 'steps array required' });
  }
  try {
    const result = await runChain(input || '', steps);
    history.unshift({
      timestamp: new Date().toISOString(),
      input: (input || '').slice(0, 100),
      ...result,
    });
    if (history.length > 15) history.pop();
    res.json(result);
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/history', (req, res) => {
  res.json(history);
});

export default router;
