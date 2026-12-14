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
    const { id, name, desc, x, y, dueDate, owner, color} = req.body;

    try {
        const [task] = await sql`
            INSERT INTO notes (id, name, description, x, y, date, owner, color)
            VALUES (${id}, ${name}, ${desc}, ${x}, ${y}, ${dueDate || null}, ${owner}, ${color})
            RETURNING id, name, description AS desc, x, y, date AS "dueDate", owner, color
        `;
        res.json(task);
    } catch (err) {
        console.error('POST /api/tasks failed:', err);
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/tasks/:id', async (req, res) => {
  const {name, desc, x, y, dueDate, owner, color} = req.body;
  const {id} = req.params;

  try {
    const [task] = await sql`
      UPDATE notes 
      SET name = ${name},
        description = ${desc},
        x = ${x},
        y = ${y},
        date = ${dueDate || null},
        color = ${color}
    WHERE id = ${id}
    RETURNING id, name, description AS desc, x, y, date AS "dueDate", owner, color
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

app.delete('/api/tasks/:id', async (req, res) => {
    const {id} = req.params;

    try{
        const [deletedTask] = await sql`
        DELETE FROM notes
        WHERE id = ${id}
        RETURNING id`;
    if (!deletedTask){
        return res.status(404).json({error: 'Task not found '});
        }
    res.json({message: 'Task deleted'});
    } catch(err){
        console.error('DELETE api/tasks.id failed: ', err)
        res.status(500).json({ error: err.message });
    }
})



app.post('/api/signup', async (req, res) => {
    const { username, email, password} = req.body;

    
    try {
        const hashed = await bcrypt.hash(password, 8);
        const [user] = await sql`
            INSERT INTO accounts (username, email, password)
            VALUES (${username}, ${email}, ${hashed})
            RETURNING username, email
        `;

        const tasks = await sql`
            SELECT
                id,
                name, 
                description AS desc,
                x,
                y,
                date AS "dueDate",
                owner,
                color
            FROM notes
            WHERE owner = ${user.username}`;


        res.json({username: user.username, email: user.email, tasks: tasks});
    } catch (err) {
        console.error('POST /api/signup failed:', err);
        res.status(500).json({ error: err.message });
    }
});
app.post('/api/login', async (req, res) => {
    const { identifier, password} = req.body;
    try {
        const [user] = await sql`
            SELECT username, email, password as hashed
            FROM accounts
            WHERE email = ${identifier}
                OR username = ${identifier}
            LIMIT 1
        `;
        if (!user || !(await bcrypt.compare(password, user.hashed))) {
            return res.status(401).json({ error: 'Invalid username/email or password' });
        }

        const tasks = await sql`
            SELECT
                id,
                name, 
                description AS desc,
                x,
                y,
                date AS "dueDate",
                owner,
                color
            FROM notes
            WHERE owner = ${user.username}`;

        res.json({
            username: user.username,
            email: user.email,
            tasks: tasks
        })


    } catch (err) {
        console.error('POST /api/signup failed:', err);
        res.status(500).json({ error: err.message });
    }
});
app.listen(3001, () => console.log('API listening on port 3001'));
