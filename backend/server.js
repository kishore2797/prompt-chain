import express from 'express';
import cors from 'cors';
import chainRoutes from './routes/chain.js';

const app = express();
const PORT = process.env.PORT || 4011;

app.use(cors());
app.use(express.json());

app.use('/api/chain', chainRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Prompt Chain API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`🔗 Prompt Chain API at http://localhost:${PORT}`);
});
