import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);

  if (req.method === 'GET') {
    const rows = await sql`SELECT * FROM nota ORDER BY id DESC`;
    return res.status(200).json(rows);
  }

  if (req.method === 'POST') {
    const { teks } = req.body;
    await sql`INSERT INTO nota (teks) VALUES (${teks})`;
    return res.status(201).json({ status: 'Berjaya' });
  }
}
