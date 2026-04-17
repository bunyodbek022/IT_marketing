import { useState, useEffect } from 'react';
import { 
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Typography, 
  Button, TextField, IconButton, Chip, Paper, Divider, useMediaQuery, Grid, Menu, MenuItem,
  Dialog, DialogTitle, DialogContent, DialogActions, Select, FormControl, InputLabel
} from '@mui/material';
import axios from 'axios';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useLang } from '../context/LangContext';
import GroupIcon from '@mui/icons-material/Group';
import ArticleIcon from '@mui/icons-material/Article';
import SchoolIcon from '@mui/icons-material/School';
import LogoutIcon from '@mui/icons-material/Logout';
import DeleteIcon from '@mui/icons-material/Delete';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useTheme } from '../context/ThemeContext';
import CourseEnrollModal from './CourseEnrollModal';

const defaultAdminCourses = [
  { id: 'def1', name: 'Backend Development', desc: "Python/Node.js, DB, API", price: "1,500,000", full: "Python (Django/FastAPI) yoki Node.js, ma'lumotlar bazasi, REST, Docker.", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800" },
  { id: 'def2', name: 'Frontend Development', desc: "HTML, CSS, React, Tailwind", price: "1,400,000", full: "React, SPA, Tailwind, JavaScript.", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800" },
  { id: 'def3', name: 'Kiber Xavfsizlik', desc: "Ethical Hacking, Linux", price: "1,800,000", full: "Kali Linux, tarmoq xavfsizligi, pentest.", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800" }
];

const SIDEBAR_WIDTH = 280;

export default function AdminPanel({ onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleLangOpen = (e) => setAnchorEl(e.currentTarget);
  const handleLangClose = (val) => {
    if (val) setLang(val);
    setAnchorEl(null);
  };

  const isMobile = useMediaQuery('(max-width:1024px)');
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('adminActiveTab') || 'dashboard';
  });

  useEffect(() => {
    localStorage.setItem('adminActiveTab', activeTab);
  }, [activeTab]);
  const [leads, setLeads] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [customCourses, setCustomCourses] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [courseDrawerOpen, setCourseDrawerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  
  // NEW BACKEND STATES
  const [dbLeads, setDbLeads] = useState([]);
  const [groups, setGroups] = useState([]);
  const [backendCourses, setBackendCourses] = useState([]);
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [gName, setGName] = useState('');
  const [gCourseId, setGCourseId] = useState('');
  const [gMentor, setGMentor] = useState('');

  // News form state
  const [nTitle, setNTitle] = useState('');
  const [nDesc, setNDesc] = useState('');
  const [nImg, setNImg] = useState(null);
  const [msg, setMsg] = useState('');

  // Course form state
  const [cName, setCName] = useState('');
  const [cPrice, setCPrice] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cFull, setCFull] = useState('');
  const [cImg, setCImg] = useState(null);
  const [cVideo, setCVideo] = useState('');
  const [cVideoFile, setCVideoFile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    refreshData();
    fetchBackendData();
  }, []);

  const fetchBackendData = async () => {
    try {
      const l = await axios.get('http://localhost:3000/leads');
      const g = await axios.get('http://localhost:3000/groups');
      const c = await axios.get('http://localhost:3000/courses');
      setDbLeads(l.data);
      setGroups(g.data);
      setBackendCourses(c.data);
    } catch(err) { console.error('Error fetching backend data', err); }
  };

  const saveGroup = async () => {
    if(!gName || !gCourseId) return alert("Barcha maydonlarni to'ldiring");
    try {
      await axios.post('http://localhost:3000/groups', { name: gName, courseId: gCourseId, mentorName: gMentor });
      setGName(''); setGCourseId(''); setGMentor('');
      fetchBackendData();
    } catch(err) { alert("Xatolik"); }
  };

  const approveLead = async () => {
    if(!selectedGroupId) return alert("Guruhni tanlang");
    try {
      await axios.post(`http://localhost:3000/leads/${selectedLead.id}/approve`, { groupId: selectedGroupId });
      setApproveModalOpen(false);
      fetchBackendData();
    } catch(e) { alert("Xatolik bo'lishi mumkin. Tasdiqlanmadi."); }
  };

  const refreshData = () => {
    setLeads(JSON.parse(localStorage.getItem('leads') || '[]'));
    setNewsList(JSON.parse(localStorage.getItem('news') || '[]'));
    setCustomCourses(JSON.parse(localStorage.getItem('custom_courses') || '[]'));
  };

  const deleteLead = (id) => {
    const fresh = leads.filter(l => l.id !== id);
    localStorage.setItem('leads', JSON.stringify(fresh));
    setLeads(fresh);
  };

  const deleteNews = (id) => {
    const fresh = newsList.filter(n => n.id !== id);
    localStorage.setItem('news', JSON.stringify(fresh));
    setNewsList(fresh);
  };

  const deleteCourse = (id) => {
    const fresh = customCourses.filter(c => c.id !== id);
    localStorage.setItem('custom_courses', JSON.stringify(fresh));
    setCustomCourses(fresh);
  };

  const saveNews = () => {
    if (!nTitle || !nDesc) return alert(t('adm-alert-news-fields'));
    const fileReader = new FileReader();
    fileReader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        try {
          const currentNews = JSON.parse(localStorage.getItem('news') || '[]');
          currentNews.unshift({ title: nTitle, desc: nDesc, img: compressedBase64, date: new Date().toLocaleString(), id: Date.now() });
          localStorage.setItem('news', JSON.stringify(currentNews.slice(0, 20)));
          setMsg(t('adm-news-saved'));
          setTimeout(() => setMsg(''), 3000);
          setNTitle(''); setNDesc(''); setNImg(null);
          refreshData();
        } catch (err) { alert(t('adm-alert-memory')); }
      };
      img.src = e.target.result;
    };
    if (nImg) fileReader.readAsDataURL(nImg);
    else saveNewsWithDefault();
  };

  const saveNewsWithDefault = () => {
    const currentNews = JSON.parse(localStorage.getItem('news') || '[]');
    currentNews.unshift({ title: nTitle, desc: nDesc, img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600', date: new Date().toLocaleString(), id: Date.now() });
    localStorage.setItem('news', JSON.stringify(currentNews.slice(0, 20)));
    setMsg(t('adm-news-saved'));
    setNTitle(''); setNDesc('');
    refreshData();
  };

  const saveCourse = async () => {
    if (!cName || !cPrice || !cDesc) return alert(t('adm-alert-course-fields'));
    
    let finalVideo = cVideo;
    let finalImg = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600';

    // Handle Image
    if (cImg) {
      finalImg = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const scaleSize = MAX_WIDTH / img.width;
            canvas.width = MAX_WIDTH;
            canvas.height = img.height * scaleSize;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.6));
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(cImg);
      });
    }

    // Handle Video File
    if (cVideoFile) {
      if (cVideoFile.size > 100 * 1024 * 1024) { // 100MB limit hint
        if (!window.confirm(t('adm-confirm-large-video'))) return;
      }
      finalVideo = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(cVideoFile);
      });
    }

    const newCourse = {
      id: Date.now(),
      name: cName, price: cPrice, desc: cDesc, full: cFull,
      img: finalImg,
      video: finalVideo,
      tags: ['Yangi']
    };

    try {
      const current = JSON.parse(localStorage.getItem('custom_courses') || '[]');
      current.push(newCourse);
      localStorage.setItem('custom_courses', JSON.stringify(current));
      setCourseDrawerOpen(false);
      setCName(''); setCPrice(''); setCDesc(''); setCFull(''); setCImg(null); setCVideo(''); setCVideoFile(null);
      refreshData();
    } catch (err) {
      alert(t('adm-alert-memory'));
    }
  };

  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const subTextColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const bgColor = theme === 'dark' ? '#08080c' : '#f8fafc';
  const cardBg = theme === 'dark' ? 'rgba(30, 41, 59, 0.4)' : '#ffffff';
  const accentBlue = '#2563eb';

  const menuItems = [
    { key: 'dashboard', label: t('adm-dashboard'), icon: <DashboardIcon /> },
    { key: 'leads',     label: t('adm-leads'),     icon: <GroupIcon /> },
    { key: 'groups',    label: 'Guruhlar',         icon: <GroupIcon /> },
    { key: 'news',      label: t('adm-news'),      icon: <ArticleIcon /> },
    { key: 'courses',   label: t('adm-courses'),   icon: <SchoolIcon /> }
  ];

  const SidebarContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 3, background: theme === 'dark' ? '#0c1220' : '#ffffff' }}>
      <Box sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 45, height: 45, background: accentBlue, borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#fff', fontSize: '1.25rem', boxShadow: '0 8px 16px rgba(37,99,235,0.2)' }}>Y</Box>
        <Typography variant="h6" sx={{ fontWeight: 900, color: textColor, letterSpacing: '2px', textTransform: 'uppercase' }}>Yuksalish</Typography>
      </Box>
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const active = activeTab === item.key;
          return (
            <ListItem button="true" key={item.key} onClick={() => { setActiveTab(item.key); setMobileOpen(false); }}
              sx={{ borderRadius: '1rem', mb: 1.5, p: 1.8, background: active ? `${accentBlue}10` : 'transparent', color: active ? accentBlue : subTextColor, '&:hover': { background: `${accentBlue}05`, color: accentBlue }, transition: 'all 0.3s ease' }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 42 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 900, fontSize: '0.9rem', letterSpacing: '0.5px' }} />
            </ListItem>
          );
        })}
      </List>



      <Button fullWidth variant="contained" onClick={onLogout} startIcon={<LogoutIcon />} sx={{ py: 1.8, borderRadius: '1.25rem', fontWeight: 900, background: '#ef4444', '&:hover': { background: '#dc2626' }, boxShadow: '0 8px 20px rgba(239,68,68,0.15)' }}>{t('adm-logout')}</Button>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: bgColor }}>
      {!isMobile && <Drawer variant="permanent" sx={{ width: SIDEBAR_WIDTH, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 'none', boxShadow: 'none' } }}>{SidebarContent}</Drawer>}
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} sx={{ '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 'none' } }}>{SidebarContent}</Drawer>

      <Box sx={{ flexGrow: 1, p: { xs: 3, lg: 6 }, pb: 10 }}>
        {/* Top Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'space-between' : 'flex-end', mb: 4, gap: 2 }}>
          {isMobile ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={() => setMobileOpen(true)} sx={{ color: textColor }}><MenuIcon /></IconButton>
              <Typography variant="h5" sx={{ fontWeight: 900, color: textColor }}>{menuItems.find(m => m.key === activeTab)?.label}</Typography>
            </Box>
          ) : (
            <div></div>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={toggleTheme} sx={{ color: theme === 'dark' ? '#fbbf24' : '#4b5563', backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
              {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <Button variant="outlined" onClick={handleLangOpen} sx={{ color: textColor, borderColor: 'var(--border-color)', borderRadius: '0.875rem', textTransform: 'uppercase', fontWeight: 900, fontSize: '0.75rem', minWidth: 55, py: 0.8, '&:hover': { borderColor: accentBlue, background: 'rgba(37,99,235,0.05)' } }}>
              {lang}
            </Button>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => handleLangClose()} PaperProps={{ sx: { background: theme === 'dark' ? '#1e293b' : '#ffffff', color: textColor, border: '1px solid var(--border-color)', mt: 1, borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' } }}>
              <MenuItem onClick={() => handleLangClose('uz')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇺🇿 O'zbek</MenuItem>
              <MenuItem onClick={() => handleLangClose('en')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇺🇸 English</MenuItem>
              <MenuItem onClick={() => handleLangClose('ru')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇷🇺 Русский</MenuItem>
            </Menu>
          </Box>
        </Box>

        {/* Tab Views */}
        {activeTab === 'dashboard' && (
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: textColor }}>{t('adm-welcome')}</Typography>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { label: t('adm-total-leads'), val: leads.length, color: accentBlue, icon: <GroupIcon /> },
                { label: t('adm-news-count'), val: newsList.length, color: '#10b981', icon: <ArticleIcon /> },
                { label: t('adm-courses-count'), val: 3 + customCourses.length, color: '#f59e0b', icon: <SchoolIcon /> }
              ].map((stat, i) => (
                <div key={i} className="glass-card p-8 border-none flex items-center justify-between" style={{ background: cardBg }}>
                   <div><p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: subTextColor }}>{stat.label}</p><h3 className="text-4xl font-black" style={{ color: textColor }}>{stat.val}</h3></div>
                   <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${stat.color}10`, color: stat.color }}>{stat.icon}</div>
                </div>
              ))}
            </div>

            {/* Monthly Sales Chart */}
            <Box sx={{ mt: 6 }}>
              <Typography variant="h6" sx={{ fontWeight: 900, mb: 3, color: textColor }}>{t('adm-sales-stat')}</Typography>
              <div className="glass-card p-6 md:p-8 border-none overflow-x-auto" style={{ background: cardBg }}>
                <div className="flex h-64 md:h-80 items-end gap-2 md:gap-4 justify-between min-w-[500px]">
                  {[
                    { month: t('mon-1'), val: 12 }, { month: t('mon-2'), val: 19 }, { month: t('mon-3'), val: 15 },
                    { month: t('mon-4'), val: 25 }, { month: t('mon-5'), val: 22 }, { month: t('mon-6'), val: 30 },
                    { month: t('mon-7'), val: 28 }, { month: t('mon-8'), val: 35 }, { month: t('mon-9'), val: 45 },
                    { month: t('mon-10'), val: 38 }, { month: t('mon-11'), val: 48 }, { month: t('mon-12'), val: 55 }
                  ].map((data, i) => (
                    <div key={i} className="flex flex-col items-center flex-1 group h-full justify-end">
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-2 text-xs font-black bg-blue-500 text-white px-2 py-1 rounded-lg">
                        {data.val} {t('adm-units')}
                      </div>
                      
                      {/* Bar */}
                      <div 
                        className="w-full sm:w-10 bg-blue-500/10 rounded-t-xl group-hover:bg-blue-500 transition-colors relative overflow-hidden" 
                        style={{ height: `${(data.val / 60) * 100}%`, minHeight: '4px' }}
                      >
                         <div className="absolute inset-0 bg-gradient-to-t from-blue-600 to-blue-400 opacity-80"></div>
                      </div>
                      
                      {/* Label */}
                      <span className="mt-4 text-[10px] md:text-xs font-bold uppercase" style={{ color: subTextColor }}>{data.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Box>
          </Box>
        )}

        {activeTab === 'leads' && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
               <div><Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: textColor }}>{t('adm-leads-title')}</Typography><Typography variant="body2" sx={{ color: subTextColor, fontWeight: 700 }}>{dbLeads.length} {t('adm-leads-desc')}</Typography></div>
               <Button variant="outlined" startIcon={<GroupIcon />} sx={{ borderRadius: '1rem', fontWeight: 900, borderColor: accentBlue, color: accentBlue }}>{t('adm-export')}</Button>
            </Box>
            <div className="grid gap-4">
              {dbLeads.map(l => (
                <div key={l.id} className="glass-card p-6 border-none flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ background: cardBg }}>
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 font-black text-xl">{l.name.charAt(0)}</div>
                    <div>
                      <h4 className="font-black text-lg" style={{ color: textColor }}>{l.name}</h4>
                      <p className="text-[#2563eb] font-bold text-sm">{l.phone}</p>
                      {l.note && <p className="text-[11px] mt-0.5" style={{ color: subTextColor }}>{l.note}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="text-right">
                      {l.course?.title
                        ? <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black" style={{ background: 'rgba(37,99,235,0.1)', color: accentBlue }}>🎓 {l.course.title}</span>
                        : <span className="text-[10px] font-bold uppercase" style={{ color: subTextColor }}>Kurs tanlanmagan</span>
                      }
                      <p className="text-[10px] font-bold uppercase mt-1" style={{ color: l.status === 'NEW' ? '#f59e0b' : l.status === 'ACCEPTED' ? '#10b981' : subTextColor }}>{l.status}</p>
                    </div>
                    {l.status === 'NEW' && <Button variant="contained" size="small" onClick={() => { setSelectedLead(l); setSelectedGroupId(''); setApproveModalOpen(true); }} sx={{ fontWeight: 900, borderRadius: '8px', background: accentBlue }}>Tasdiqlash</Button>}
                    <IconButton onClick={async () => { await axios.delete(`http://localhost:3000/leads/${l.id}`); fetchBackendData(); }} sx={{ color: '#ef4444', background: 'rgba(239,68,68,0.05)', '&:hover': { background: 'rgba(239,68,68,0.15)' } }}><DeleteIcon fontSize="small" /></IconButton>
                  </div>
                </div>
              ))}
            </div>
          </Box>
        )}

        {activeTab === 'news' && (
          <Box className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4"><div className="glass-card p-8 sticky top-6 border-none" style={{ background: cardBg }}><h3 className="text-2xl font-black mb-8" style={{ color: textColor }}>{t('adm-news-add')}</h3><div className="flex flex-col gap-6"><TextField fullWidth placeholder={t('adm-title-placeholder')} value={nTitle} onChange={e => setNTitle(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem', color: textColor, background: 'rgba(37,99,235,0.02)' }, '& .MuiOutlinedInput-input': { color: textColor } }} /><TextField fullWidth multiline rows={5} placeholder={t('adm-text-placeholder')} value={nDesc} onChange={e => setNDesc(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem', color: textColor, background: 'rgba(37,99,235,0.02)' }, '& .MuiOutlinedInput-input': { color: textColor } }} /><div className="relative border-2 border-dashed rounded-xl p-6 text-center group cursor-pointer hover:border-blue-500 transition-all" style={{ borderColor: 'var(--border-color)' }}><input type="file" onChange={e => setNImg(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer" /><p className="text-xs font-black uppercase" style={{ color: subTextColor }}>{nImg ? 'Rasm ✓' : t('adm-img-upload')}</p></div><Button fullWidth variant="contained" onClick={saveNews} sx={{ py: 2, borderRadius: '0.75rem', fontWeight: 900, background: accentBlue }}>{t('adm-publish')}</Button>{msg && <p className="text-center text-xs font-black text-emerald-500 mt-2">{msg}</p>}</div></div></div>
            <div className="lg:col-span-8 flex flex-col gap-4">
                <h3 className="text-2xl font-black mb-4" style={{ color: textColor }}>{t('adm-news-existing')}</h3>
                {newsList.map(n => (
                   <div key={n.id} className="glass-card p-4 border-none flex gap-6 items-center" style={{ background: cardBg }}><img src={n.img} className="w-24 h-24 rounded-2xl object-cover" alt="" /><div className="flex-1"><h4 className="font-black text-lg" style={{ color: textColor }}>{n.title}</h4><p className="text-xs line-clamp-2" style={{ color: subTextColor }}>{n.desc}</p></div><IconButton onClick={() => deleteNews(n.id)} sx={{ color: '#ef4444' }}><DeleteIcon /></IconButton></div>
                ))}
            </div>
          </Box>
        )}

        {activeTab === 'groups' && (
          <Box className="grid lg:grid-cols-12 gap-10">
             <div className="lg:col-span-4"><div className="glass-card p-8 sticky top-6 border-none" style={{ background: cardBg }}><h3 className="text-2xl font-black mb-8" style={{ color: textColor }}>Yangi Guruh</h3><div className="flex flex-col gap-6">
             <TextField fullWidth placeholder="Guruh nomi" value={gName} onChange={e => setGName(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem', color: textColor, background: 'rgba(37,99,235,0.02)' } }} />
             <TextField fullWidth placeholder="Mentor nomi" value={gMentor} onChange={e => setGMentor(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem', color: textColor, background: 'rgba(37,99,235,0.02)' } }} />
             <FormControl fullWidth>
                <InputLabel sx={{ color: subTextColor }}>Kurs</InputLabel>
                <Select value={gCourseId} onChange={e => setGCourseId(e.target.value)} label="Kurs" sx={{ borderRadius: '0.75rem', color: textColor, background: 'rgba(37,99,235,0.02)' }}>
                   {backendCourses.map(c => <MenuItem key={c.id} value={c.id}>{c.title}</MenuItem>)}
                </Select>
             </FormControl>
             <Button fullWidth variant="contained" onClick={saveGroup} sx={{ py: 2, borderRadius: '0.75rem', fontWeight: 900, background: accentBlue }}>Yaratish</Button>
             </div></div></div>
             <div className="lg:col-span-8 flex flex-col gap-4">
                 <h3 className="text-2xl font-black mb-4" style={{ color: textColor }}>Mavjud Guruhlar</h3>
                 {groups.map(g => (
                    <div key={g.id} className="glass-card p-6 border-none flex items-center justify-between" style={{ background: cardBg }}>
                       <div><h4 className="font-black text-xl" style={{ color: textColor }}>{g.name}</h4><p className="text-sm text-blue-500 font-bold">{g.course?.title}</p></div>
                       <div className="text-right"><p className="text-sm font-bold" style={{color: subTextColor}}>Mentor: {g.mentorName}</p><Chip label={`${g._count?.enrollments || 0} o'quvchi`} size="small" sx={{mt: 1, background: 'rgba(37,99,235,0.1)', color: accentBlue, fontWeight: 'bold'}} /></div>
                       <IconButton onClick={async () => { await axios.delete(`http://localhost:3000/groups/${g.id}`); fetchBackendData(); }} sx={{ color: '#ef4444' }}><DeleteIcon /></IconButton>
                    </div>
                 ))}
             </div>
          </Box>
        )}

        {activeTab === 'courses' && (
            <Box>
                <div className="flex justify-between items-center mb-10">
                    <div><Typography variant="h4" sx={{ fontWeight: 900, color: textColor }}>{t('adm-courses-title')}</Typography><Typography variant="body2" sx={{ color: subTextColor, fontWeight: 700 }}>{3 + customCourses.length} {t('adm-courses-desc')}</Typography></div>
                    <Button variant="contained" onClick={() => setCourseDrawerOpen(true)} sx={{ borderRadius: '1rem', px: 4, py: 1.5, fontWeight: 900, background: accentBlue }}>{t('adm-new-course')}</Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {defaultAdminCourses.map((c) => (
                        <div key={c.id} onClick={() => setSelectedCourse(c)} className="glass-card p-8 border-none opactity-80 cursor-pointer hover:shadow-lg transition-shadow" style={{ background: cardBg, opacity: 0.9 }}>
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6"><SchoolIcon fontSize="large" /></div>
                            <h4 className="text-xl font-black mb-2" style={{ color: textColor }}>{c.name}</h4>
                            <p className="text-xs mb-4" style={{ color: subTextColor }}>{t('adm-core-desc')}</p>
                            <Chip label={t('adm-core')} size="small" sx={{ fontWeight: 800, borderRadius: '6px', background: 'rgba(37,99,235,0.1)', color: accentBlue }} />
                        </div>
                    ))}
                    {customCourses.map(c => (
                        <div key={c.id} onClick={() => setSelectedCourse(c)} className="glass-card p-8 border-none flex flex-col cursor-pointer hover:shadow-lg transition-shadow" style={{ background: cardBg }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500"><SchoolIcon fontSize="large" /></div>
                                <IconButton onClick={(e) => { e.stopPropagation(); deleteCourse(c.id); }} sx={{ color: '#ef4444', height: 40 }}><DeleteIcon /></IconButton>
                            </Box>
                            <h4 className="text-xl font-black mb-2" style={{ color: textColor }}>{c.name}</h4>
                            <p className="text-sm mb-4 line-clamp-3" style={{ color: subTextColor }}>{c.desc}</p>
                            <div className="mt-auto pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                                <p className="text-lg font-black text-blue-500">{c.price} {t('adm-uzs')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Box>
        )}
      </Box>

      {/* Add Course Drawer - Refined Spacing */}
      <Drawer 
        anchor="right" 
        open={courseDrawerOpen} 
        onClose={() => setCourseDrawerOpen(false)} 
        PaperProps={{ 
          sx: { 
            width: { xs: '100%', md: 620 }, 
            background: theme === 'dark' ? '#0c1220' : '#ffffff', 
            p: 0,
            boxShadow: '-15px 0 50px rgba(0,0,0,0.3)',
            borderLeft: '1px solid var(--border-color)'
          } 
        }}
      >
          {/* Header Section - Increased Padding */}
          <Box sx={{ p: 5, pb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', mb: 2 }}>
              <Box>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: textColor, trackingTight: '-1px' }}>
                    {t('adm-new-course')}
                  </Typography>
                  <Typography variant="caption" sx={{ color: subTextColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {t('adm-courses-title')}
                  </Typography>
              </Box>
              <IconButton onClick={() => setCourseDrawerOpen(false)} sx={{ border: '1px solid var(--border-color)', borderRadius: '12px' }}>
                <CloseIcon sx={{ color: textColor }} />
              </IconButton>
          </Box>

          {/* Body Section - Increased Padding (p: 5) for better breathing room */}
          <Box sx={{ p: 5, pt: 2, display: 'flex', flexDirection: 'column', gap: 5 }}>
              
              {/* Block 1: Basic Info */}
              <Box>
                <Typography sx={{ color: subTextColor, fontSize: '0.75rem', fontWeight: 900, mb: 3, letterSpacing: '1.5px' }}>{t('adm-course-info')}</Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={7}>
                        <TextField 
                          fullWidth 
                          label={t('adm-course-name')} 
                          placeholder="Fronetnd / Backend"
                          value={cName} 
                          onChange={e => setCName(e.target.value)} 
                          sx={{ '& .MuiOutlinedInput-root': { color: textColor, borderRadius: '1.25rem' }, '& .MuiOutlinedInput-input': { color: textColor } }} 
                        />
                    </Grid>
                    <Grid item xs={12} md={5}>
                        <TextField 
                          fullWidth 
                          label={t('adm-course-price')} 
                          placeholder="Summa"
                          value={cPrice} 
                          onChange={e => setCPrice(e.target.value)} 
                          sx={{ '& .MuiOutlinedInput-root': { color: textColor, borderRadius: '1.25rem' }, '& .MuiOutlinedInput-input': { color: textColor } }} 
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField 
                          fullWidth 
                          multiline 
                          rows={2} 
                          label={t('adm-course-short-desc')} 
                          value={cDesc} 
                          onChange={e => setCDesc(e.target.value)} 
                          sx={{ '& .MuiOutlinedInput-root': { color: textColor, borderRadius: '1.25rem' }, '& .MuiOutlinedInput-input': { color: textColor } }} 
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField 
                          fullWidth 
                          multiline 
                          rows={4} 
                          label={t('adm-course-long-desc')} 
                          value={cFull} 
                          onChange={e => setCFull(e.target.value)} 
                          sx={{ '& .MuiOutlinedInput-root': { color: textColor, borderRadius: '1.25rem' } }} 
                        />
                    </Grid>
                </Grid>
              </Box>

              {/* Block 2: Media */}
              <Box>
                <Typography sx={{ color: subTextColor, fontSize: '0.75rem', fontWeight: 900, mb: 3, letterSpacing: '1.5px' }}>{t('adm-media-video')}</Typography>
                <Grid container spacing={3}>
                    <Grid item xs={6}>
                        <Box sx={{ 
                          position: 'relative', border: '2px dashed var(--border-color)', borderRadius: '1.5rem', 
                          p: 3, textAlign: 'center', height: '150px', display: 'flex', flexDirection: 'column', 
                          justifyContent: 'center', background: 'rgba(37,99,235,0.02)', cursor: 'pointer',
                          '&:hover': { borderColor: accentBlue, background: 'rgba(37,99,235,0.05)' } 
                        }}>
                            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setCImg(e.target.files[0])} accept="image/*" />
                            <CloudUploadIcon sx={{ color: accentBlue, fontSize: 40, mb: 1, opacity: 0.8 }} />
                            <Typography sx={{ color: textColor, fontWeight: 900, fontSize: '0.85rem' }}>{cImg ? 'Rasm ✓' : t('adm-cover')}</Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={6}>
                        <Box sx={{ 
                          position: 'relative', border: '2px dashed var(--border-color)', borderRadius: '1.5rem', 
                          p: 3, textAlign: 'center', height: '150px', display: 'flex', flexDirection: 'column', 
                          justifyContent: 'center', background: 'rgba(37,99,235,0.02)', cursor: 'pointer',
                          '&:hover': { borderColor: accentBlue, background: 'rgba(37,99,235,0.05)' } 
                        }}>
                            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setCVideoFile(e.target.files[0])} accept="video/*" />
                            <CloudUploadIcon sx={{ color: accentBlue, fontSize: 40, mb: 1, opacity: 0.8 }} />
                            <Typography sx={{ color: textColor, fontWeight: 900, fontSize: '0.85rem' }}>{cVideoFile ? 'Video ✓' : t('adm-video')}</Typography>
                        </Box>
                    </Grid>
                </Grid>
                <TextField 
                  fullWidth 
                  label={t('adm-youtube')} 
                  value={cVideo} 
                  onChange={e => setCVideo(e.target.value)} 
                  sx={{ mt: 3, '& .MuiOutlinedInput-root': { color: textColor, borderRadius: '1.25rem' } }} 
                />
              </Box>

              {/* Action */}
              <Box sx={{ mt: 2, pb: 4 }}>
                  <Button 
                    fullWidth 
                    variant="contained" 
                    onClick={saveCourse} 
                    sx={{ 
                      py: 2.2, borderRadius: '1.5rem', fontWeight: 900, fontSize: '1.1rem', 
                      background: `linear-gradient(135deg, ${accentBlue}, #1d4ed8)`, 
                      boxShadow: '0 10px 30px rgba(37,99,235,0.25)'
                    }}
                  >
                    {t('adm-publish')}
                  </Button>
              </Box>
          </Box>
      </Drawer>

      <Dialog open={approveModalOpen} onClose={() => setApproveModalOpen(false)} PaperProps={{ sx: { background: cardBg, color: textColor, borderRadius: '1.5rem', minWidth: 440 } }}>
         <DialogTitle sx={{ fontWeight: 900, fontSize: '1.2rem' }}>Guruhga tushirish (Trial)</DialogTitle>
         <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 2 }}>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(37,99,235,0.06)' }}>
              <p className="font-black" style={{ color: textColor }}>{selectedLead?.name}</p>
              <p className="text-sm" style={{ color: subTextColor }}>{selectedLead?.phone}</p>
              {selectedLead?.course?.title && (
                <span className="inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-full text-xs font-black" style={{ background: 'rgba(37,99,235,0.1)', color: accentBlue }}>🎓 {selectedLead.course.title}</span>
              )}
            </div>
            <FormControl fullWidth>
                <InputLabel sx={{ color: subTextColor }}>Guruh tanlang</InputLabel>
                <Select 
                  value={selectedGroupId} 
                  onChange={e => setSelectedGroupId(e.target.value)} 
                  label="Guruh tanlang" 
                  sx={{ 
                    borderRadius: '1rem', 
                    color: textColor,
                    '& .MuiSelect-select': { py: 1.5 }
                  }}
                >
                   {groups.length > 0 ? (
                     groups.map(g => (
                       <MenuItem key={g.id} value={g.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', py: 1 }}>
                         <div className="flex items-center gap-2">
                           <span style={{ fontWeight: 900, color: textColor }}>{g.name}</span>
                           {selectedLead?.courseId === g.courseId && (
                             <Chip label="Tavsiya" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 900, background: '#2563eb', color: '#fff' }} />
                           )}
                         </div>
                         {g.course?.title && (
                           <span style={{ fontSize: '0.7rem', color: accentBlue, fontWeight: 700 }}>
                             {g.course.title}
                           </span>
                         )}
                       </MenuItem>
                     ))
                   ) : (
                     <MenuItem disabled sx={{ color: subTextColor }}>
                       Hali guruhlar yaratilmagan
                     </MenuItem>
                   )}
                </Select>
            </FormControl>
         </DialogContent>
         <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setApproveModalOpen(false)} sx={{ color: subTextColor }}>Bekor qilish</Button>
            <Button variant="contained" onClick={approveLead} sx={{ borderRadius: '1rem', background: accentBlue, fontWeight: 900 }}>Tasdiqlash</Button>
         </DialogActions>
      </Dialog>

      <CourseEnrollModal 
        open={Boolean(selectedCourse)} 
        onClose={() => setSelectedCourse(null)} 
        course={selectedCourse} 
      />
    </Box>
  );
}
