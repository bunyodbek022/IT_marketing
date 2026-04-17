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
        { title: 'Backend Development', description: 'Tizimdagi asosiy yonalish.', price: 1000000 },
        { title: 'Frontend Development', description: 'Tizimdagi asosiy yonalish', price: 1000000 },
        { title: 'Kiber Xavfsizlik', description: 'Tizimdagi asosiy yonalish', price: 1200000 }
     ];
     
     let created = 0;
     for(const c of courses) {
         const cr = await fetch('http://localhost:3000/courses', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
             body: JSON.stringify(c)
         });
         const data = await cr.json();
         if(cr.ok) {
             console.log('Created course:', c.title);
             created++;
         } else {
             console.error('Failed:', c.title, data);
         }
     }
  } catch(e) { console.error(e); }
}
main();
