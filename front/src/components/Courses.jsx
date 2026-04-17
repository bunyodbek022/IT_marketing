import { useLang } from '../context/LangContext';
import { Button, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import SecurityIcon from '@mui/icons-material/Security';
import WebIcon from '@mui/icons-material/Web';
import SchoolIcon from '@mui/icons-material/School';
import { useState, useEffect } from 'react';

const defaultCourses = [
  {
    id: 1,
    name: "Backend Development",
    price: "1,500,000",
    icon: <CodeIcon sx={{ fontSize: 40, color: '#2563eb' }} />,
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800",
    desc: "Python/Node.js, DB, API",
    tags: ["Python", "Node.js", "REST API", "Docker"],
    full: "Python (Django/FastAPI) yoki Node.js, ma'lumotlar bazasi, REST, Docker."
  },
  {
    id: 2,
    name: "Frontend Development",
    price: "1,400,000",
    icon: <WebIcon sx={{ fontSize: 40, color: '#2563eb' }} />,
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800",
    desc: "HTML, CSS, React, Tailwind",
    tags: ["React", "Tailwind", "JavaScript", "Vite"],
    full: "React, SPA, Tailwind, JavaScript."
  },
  {
    id: 3,
    name: "Kiber xavfsizlik",
    price: "1,800,000",
    icon: <SecurityIcon sx={{ fontSize: 40, color: '#2563eb' }} />,
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800",
    desc: "Ethical Hacking, Linux",
    tags: ["Kali Linux", "Pentest", "Network", "CTF"],
    full: "Kali Linux, tarmoq xavfsizligi, pentest."
  }
];

export default function Courses({ onOpenCourse }) {
  const { t } = useLang();
  const [courses, setCourses] = useState(defaultCourses);

  useEffect(() => {
    const custom = JSON.parse(localStorage.getItem('custom_courses') || '[]');
    // Transform custom courses to match the structure
    const formattedCustom = custom.map(c => ({
      ...c,
      icon: <SchoolIcon sx={{ fontSize: 40, color: '#2563eb' }} />,
      tags: c.tags || ['Interaktiv']
    }));
    setCourses([...defaultCourses, ...formattedCustom]);
  }, []);

  return (
    <section className="px-4 lg:px-8 max-w-7xl mx-auto pb-20 pt-44 lg:pt-52" id="courses">
      <div className="text-center mb-16 lg:mb-24">
        <h2 className="text-5xl lg:text-7xl font-black mb-6 drop-shadow-sm" style={{ color: 'var(--text-primary)' }}>
          {t('c-h2')}
        </h2>
        <p className="text-sm mt-3 font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
          O'zingizni qiziqtirgan yo'nalishni tanlang
        </p>
        <div className="w-24 h-1.5 bg-[#2563eb] mx-auto rounded-full mt-6 shadow-lg shadow-blue-500/10"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {courses.map(c => (
          <div key={c.id} className="glass-card group p-6 lg:p-8 flex flex-col gap-6 border-none">

            {/* Rasm */}
            <div className="slider-img h-48 rounded-3xl overflow-hidden border border-white/5">
              <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>

            {/* Kurs nomi va tavsif */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/5 flex items-center justify-center shrink-0">
                {c.icon}
              </div>
              <div>
                <h3 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>{c.name}</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mt-1">{c.tags[0]}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{c.desc}</p>

            {/* Teglar - Blue only */}
            <div className="flex flex-wrap gap-2">
              {c.tags.map(tag => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  sx={{
                    background: 'rgba(37,99,235,0.05)',
                    color: '#2563eb',
                    border: '1px solid rgba(37,99,235,0.1)',
                    fontSize: '0.75rem',
                    fontWeight: 900,
                    borderRadius: '0.75rem'
                  }}
                />
              ))}
            </div>

            {/* Narx qatori */}
            <div className="flex justify-between items-center px-5 py-4 rounded-2xl border" 
                 style={{ background: 'rgba(37,99,235,0.03)', borderColor: 'var(--border-color)' }}>
              <span className="text-[10px] uppercase tracking-widest font-black" style={{ color: 'var(--text-secondary)' }}>
                {t('price-label')}
              </span>
              <span className="text-[#2563eb] font-black text-lg">{c.price} UZS</span>
            </div>

            {/* Tugma - Unified Blue */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                background: '#2563eb',
                color: '#fff',
                borderRadius: '1.25rem',
                py: 1.8,
                fontWeight: 900,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: '0 8px 30px rgba(37,99,235,0.15)',
                mt: 'auto',
                transition: 'all 0.3s ease',
                '&:hover': { background: '#1d4ed8', transform: 'translateY(-3px)', boxShadow: '0 12px 40px rgba(37,99,235,0.25)' }
              }}
              onClick={() => {
                onOpenCourse(c);
              }}
            >
              {t('btn-det')} →
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
