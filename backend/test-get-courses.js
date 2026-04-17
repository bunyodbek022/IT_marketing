async function main() {
  try {
     const loginRes = await fetch('http://localhost:3000/auth/login', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: 'admin123' })
     });
     const loginData = await loginRes.json();
     const token = loginData.access_token;
     
     const res = await fetch('http://localhost:3000/courses', {
        headers: { 'Authorization': `Bearer ${token}` }
     });
     const data = await res.json();
     console.log('GET /courses output:', JSON.stringify(data, null, 2));
  } catch(e) { console.error(e); }
}
main();
