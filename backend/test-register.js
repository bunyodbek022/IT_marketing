async function main() {
  try {
    const res = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Foydalanuvchi',
        phone: '+998901234567',
        username: 'testuser_' + Date.now(),
        password: 'test12345'
      })
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Response:', JSON.stringify(data, null, 2));
  } catch(e) { console.error(e); }
}
main();
