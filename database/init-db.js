import mariadb from 'mariadb';
import * as dotenv from 'dotenv';

dotenv.config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  connectionLimit: 1,
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The database container may still be starting: retry for about 60 seconds.
async function connect(retries = 30) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await pool.getConnection();
    } catch (err) {
      if (attempt >= retries) throw err;
      console.log(`Database not ready (attempt ${attempt}/${retries}), retrying...`);
      await wait(2000);
    }
  }
}

async function initDB() {
  let conn;
  let exitCode = 0;
  try {
    console.log(`Initializing database on host ${process.env.DB_HOST}`);
    conn = await connect();

    await conn.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Schema is ready.');

    const [{ count }] = await conn.query('SELECT COUNT(*) AS count FROM posts');
    if (Number(count) === 0) {
      await conn.query(`
        INSERT INTO posts (title, content) VALUES
        ('First post', 'Content of the first post'),
        ('Second post', 'Content of the second post'),
        ('Third post', 'Content of the third post')
      `);
      console.log('Sample data inserted.');
    } else {
      console.log('Posts already exist, skipping sample data.');
    }
  } catch (err) {
    console.error('Database initialization failed:', err);
    exitCode = 1;
  } finally {
    if (conn) conn.release();
    await pool.end();
    process.exit(exitCode);
  }
}

initDB();
