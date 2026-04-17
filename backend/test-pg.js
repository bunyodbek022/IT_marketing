const { Client } = require('pg');
require('dotenv').config();

async function run() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const res = await client.query('SELECT * FROM "Admin"');
  console.log('Admins found:', res.rows.length);
  if (res.rows.length === 0) {
    const bcrypt = require('bcrypt');
    const hash = await bcrypt.hash('admin123', 10);
    const id = require('crypto').randomUUID();
    await client.query(
      'INSERT INTO "Admin" (id, username, password, name, role, "updatedAt") VALUES ($1, $2, $3, $4, $5, $6)',
      [id, 'admin', hash, 'Super Admin', 'SUPERADMIN', new Date()]
    );
    console.log('Created admin with username: admin and password: admin123');
  } else {
    console.log('First admin:', res.rows[0].username, 'Role:', res.rows[0].role);
  }
  await client.end();
}
run().catch(console.error);
