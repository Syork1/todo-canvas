import 'dotenv/config';
import express from 'express';
import { neon } from '@neondatabase/serverless';
import cors from 'cors';

const app = express();
const sql = neon(process.env.DATABASE_URL);

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/tasks', async (req, res) => {
  const { id, name, desc, x, y, dueDate} = req.body;

  try {
    const [task] = await sql`
      INSERT INTO notes (id, name, description, x, y, date, owner)
      VALUES (${id}, ${name}, ${desc}, ${x}, ${y}, ${dueDate || null}, ${"test"})
      RETURNING id, name, description, x, y, date, owner
    `;
    res.json(task);
  } catch (err) {
  console.error('POST /api/tasks failed:', err);
  res.status(500).json({ error: err.message });
}

});

app.listen(3001, () => console.log('API listening on port 3001'));
