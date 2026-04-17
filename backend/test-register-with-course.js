async function main() {
  try {
    // First get a real courseId from DB
    const loginRes = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    });
    const loginData = await loginRes.json();
    const token = loginData.access_token;
    
    const coursesRes = await fetch('http://localhost:3000/courses', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const courses = await coursesRes.json();
    console.log('Available courses:', courses.map(c => ({ id: c.id, title: c.title })));
    
    if (courses.length === 0) { console.log('No courses found!'); return; }
    
    // Now try register WITH courseId
    const registerRes = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Talaba',
        phone: '+998901111' + Date.now().toString().slice(-3),
        username: 'talaba_' + Date.now(),
        password: 'test12345',
        courseId: courses[0].id
      })
    });
    const regData = await registerRes.json();
    console.log('Register status:', registerRes.status);
    console.log('Register response:', JSON.stringify(regData, null, 2));
  } catch(e) { console.error(e); }
}
main();
