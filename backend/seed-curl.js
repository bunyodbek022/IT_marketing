const axios = require('axios');
async function main() {
  try {
     const loginRes = await axios.post('http://localhost:3000/auth/login', { username: 'admin', password: 'admin123' });
     const token = loginRes.data.access_token;
     
     const coursesReq = await axios.get('http://localhost:3000/courses', { headers: { Authorization: `Bearer ${token}` }});
     if (coursesReq.data.length > 0) {
         console.log('Courses already exist!');
         return;
     }

     const courses = [
        { title: 'Backend Development', description: 'Tizimdagi asosiy yonalish.', price: '1000000' },
        { title: 'Frontend Development', description: 'Tizimdagi asosiy yonalish', price: '1000000' },
        { title: 'Kiber Xavfsizlik', description: 'Tizimdagi asosiy yonalish', price: '1000000' }
     ];
     
     for(const c of courses) {
         await axios.post('http://localhost:3000/courses', c, { headers: { Authorization: `Bearer ${token}` }});
         console.log('Created course:', c.title);
     }
  } catch(e) { console.error(e.response ? e.response.data : e.message); }
}
main();
