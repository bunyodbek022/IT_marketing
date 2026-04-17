const { Pool } = require('pg');
const pool = new Pool({ connectionString: "postgresql://postgres:postgres@localhost:5432/yuksalish_db?schema=public" });
async function main() {
  const res = await pool.query('SELECT id, name, username, phone, status, role FROM "Student" WHERE phone = $1', ['+998932345467']);
  console.log('Student Rows:', JSON.stringify(res.rows, null, 2));
  await pool.end();
}
main();
