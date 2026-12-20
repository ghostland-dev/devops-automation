import express from 'express';
import mariadb from 'mariadb';
import * as dotenv from 'dotenv';

dotenv.config();

export const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  connectionLimit: 5,
});

const app = express();

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the DevOps Automation API' });
});

app.get('/health', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query('SELECT 1');
    res.json({ status: 'ok', database: 'up' });
  } catch {
    res.status(503).json({ status: 'degraded', database: 'down' });
  } finally {
    if (conn) conn.release();
  }
});

app.get('/post', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT id, title, content, createdAt FROM posts ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not fetch posts' });
  } finally {
    if (conn) conn.release();
  }
});

// Start listening unless the module is imported by the test suite.
if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

export default app;
