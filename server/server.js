import 'dotenv/config';
import express from 'express';
import { neon } from '@neondatabase/serverless';
import cors from 'cors';
import bcrypt from "bcryptjs";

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

app.put('/api/tasks/:id', async (req, res) => {
  const {name, desc, x, y, dueDate} = req.body;
  const {id} = req.params;

  try {
    const [task] = await sql`
      UPDATE notes 
      SET name = ${name},
        description = ${desc},
        x = ${x},
        y = ${y},
        date = ${dueDate || null},
        owner = ${"test"}
    WHERE id = ${id}
    RETURNING name, description, x, y, date, owner
    `;

    if (!task){
        return res.status(404).json({ error: 'Task not found'});
    }
    res.json(task);
    } catch (err) {
        console.error('PUT /api/tasks failed:', err);
        res.status(500).json({ error: err.message });
    }
}); 

app.post('/api/signup', async (req, res) => {
    const { username, email, password} = req.body;

    
    try {
        const hashed = await bcrypt.hash(password, 8);
        const [user] = await sql`
            INSERT INTO accounts (username, email, password)
            VALUES (${username}, ${email}, ${hashed})
            RETURNING username, email
        `;
        res.json(user);
    } catch (err) {
        console.error('POST /api/signup failed:', err);
        res.status(500).json({ error: err.message });
    }
});
{/*
app.pull('/api/signup', async (req, res) => {
    const { username, password} = req.body;

    var salt = bcrypt.genSaltSync(10);
    var hashed = bcrypt.hashSync(password, salt)
    try {
        const [user] = await sql`
            INSERT INTO accounts (username, password)
            VALUES (${username}, ${hashed})
            RETURNING username, password
        `;
        res.json(user);
    } catch (err) {
        console.error('POST /api/signup failed:', err);
        res.status(500).json({ error: err.message });
    }
});
 */}
app.listen(3001, () => console.log('API listening on port 3001'));
