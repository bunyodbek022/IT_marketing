async function main() {
  try {
     const loginRes = await fetch('http://localhost:3000/auth/login', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: 'admin123' })
     });
     const loginData = await loginRes.json();
     const token = loginData.access_token;
     
     const courses = [
        { title: 'Backend Development', description: 'Tizimdagi asosiy yonalish.', price: '1000000 UZS' },
        { title: 'Frontend Development', description: 'Tizimdagi asosiy yonalish', price: '300000 UZS' },
        { title: 'Kiber Xavfsizlik', description: 'Tizimdagi asosiy yonalish', price: '1000000 UZS' }
     ];
     
     for(const c of courses) {
         await fetch('http://localhost:3000/courses', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
             body: JSON.stringify(c)
         });
         console.log('Created course:', c.title);
     }
  } catch(e) { console.error(e); }
}
main();
