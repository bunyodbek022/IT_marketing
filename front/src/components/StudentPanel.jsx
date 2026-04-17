import { useState, useEffect } from 'react';
import { 
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Typography, 
  Button, TextField, IconButton, Chip, Paper, Divider, useMediaQuery, Grid, Card, CardContent
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import SchoolIcon from '@mui/icons-material/School';
import ArticleIcon from '@mui/icons-material/Article';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import axios from 'axios';

export default function StudentPanel({ onLogout }) {
  const { theme } = useTheme();
  const { lang, t } = useLang();
  const isMobile = useMediaQuery('(max-width:900px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('courses');
  
  const [courses, setCourses] = useState([]);
  const [groups, setGroups] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [subText, setSubText] = useState('');
  const [subFile, setSubFile] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [cRes, gRes, aRes] = await Promise.all([
        axios.get('http://localhost:3000/student-dashboard/courses', config),
        axios.get('http://localhost:3000/student-dashboard/groups', config),
        axios.get('http://localhost:3000/student-dashboard/assignments', config)
      ]);
      setCourses(cRes.data);
      setGroups(gRes.data);
      setAssignments(aRes.data);
    } catch (err) {
      console.error("LMS fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmission = async (e) => {
    e.preventDefault();
    if (!selectedAssignment) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:3000/student-dashboard/submit', {
        assignmentId: selectedAssignment.id,
        textContent: subText,
        fileUrl: "" // In real app, upload file first
      }, config);
      alert("✓ Vazifa yuborildi!");
      setSubText('');
      setSelectedAssignment(null);
      fetchData();
    } catch (err) {
      alert("Xatolik yuz berdi");
    }
  };

  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const subTextColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const bgColor = theme === 'dark' ? '#08080c' : '#f8fafc';
  const cardBg = theme === 'dark' ? 'rgba(30, 41, 59, 0.4)' : '#ffffff';
  const accentBlue = '#2563eb';

  const menuItems = [
    { key: 'courses',     label: "Kurslarim", icon: <SchoolIcon /> },
    { key: 'groups',      label: "Guruhlarim", icon: <GroupIcon /> },
    { key: 'assignments', label: "Vazifalar", icon: <ArticleIcon /> }
  ];

  const SidebarContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 3, background: theme === 'dark' ? '#0c1220' : '#ffffff' }}>
      <Box sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 45, height: 45, background: accentBlue, borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#fff', fontSize: '1.25rem' }}>Y</Box>
        <Typography variant="h6" sx={{ fontWeight: 900, color: textColor, letterSpacing: '2px' }}>STUDENT</Typography>
      </Box>
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const active = activeTab === item.key;
          return (
            <ListItem button key={item.key} onClick={() => { setActiveTab(item.key); setMobileOpen(false); }}
              sx={{ borderRadius: '1rem', mb: 1.5, p: 1.5, background: active ? `${accentBlue}10` : 'transparent', color: active ? accentBlue : subTextColor, '&:hover': { background: `${accentBlue}05` } }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 42 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 900, fontSize: '0.9rem' }} />
            </ListItem>
          );
        })}
      </List>
      <Button fullWidth onClick={onLogout} startIcon={<LogoutIcon />} sx={{ mt: 'auto', p: 2, borderRadius: '1rem', fontWeight: 900, color: '#ef4444', background: 'rgba(239, 68, 68, 0.05)', '&:hover': { background: 'rgba(239, 68, 68, 0.1)' } }}>CHIQISH</Button>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: bgColor }}>
      {!isMobile && <Box sx={{ width: 280 }}>{SidebarContent}</Box>}
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} sx={{ '& .MuiDrawer-paper': { width: 280 } }}>{SidebarContent}</Drawer>

      <Box sx={{ flexGrow: 1, p: { xs: 2, lg: 5 } }}>
        <Box sx={{ mb: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {isMobile && <IconButton onClick={() => setMobileOpen(true)} sx={{ color: textColor }}><MenuIcon /></IconButton>}
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, color: textColor }}>{user.name || 'Talaba'} 👋</Typography>
            <Typography variant="body2" sx={{ color: subTextColor, fontWeight: 700 }}>Yuksalish IT Academy LMS Portal</Typography>
          </Box>
        </Box>

        {activeTab === 'courses' && (
          <Grid container spacing={3}>
            {courses.length > 0 ? courses.map((item) => (
              <Grid item xs={12} md={6} lg={4} key={item.id}>
                <Card sx={{ background: cardBg, borderRadius: '2rem', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
                  <Box sx={{ height: 180, overflow: 'hidden' }}>
                    <img src={item.course.imageUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600'} alt={item.course.title} width="100%" height="100%" style={{ objectFit: 'cover' }} />
                  </Box>
                  <CardContent sx={{ p: 4 }}>
                    <Chip 
                      label={item.status === 'TRIAL' ? "SIN OV MUDDATI" : "FAOLL"} 
                      size="small" 
                      sx={{ 
                        mb: 2, 
                        fontWeight: 900, 
                        fontSize: '10px',
                        background: item.status === 'TRIAL' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        color: item.status === 'TRIAL' ? '#f59e0b' : '#10b981',
                        border: `1px solid ${item.status === 'TRIAL' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
                      }} 
                    />
                    <Typography variant="h5" sx={{ fontWeight: 900, color: textColor, mb: 1 }}>{item.course.title}</Typography>
                    <Typography sx={{ color: subTextColor, mb: 3, fontSize: '0.85rem' }}>{item.course.description}</Typography>
                    <Button fullWidth variant="contained" startIcon={<PlayCircleIcon />} sx={{ borderRadius: '1rem', py: 1.5, fontWeight: 900, background: accentBlue }}>Darslarni boshlash</Button>
                  </CardContent>
                </Card>
              </Grid>
            )) : <Grid item xs={12}><Paper sx={{ p: 10, textAlign: 'center', background: cardBg, borderRadius: '2rem' }}>Kurslar mavjud emas. Admin tasdiqlashini kuting.</Paper></Grid>}
          </Grid>
        )}

        {activeTab === 'groups' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Table Header */}
            {!isMobile && groups.length > 0 && (
              <Box sx={{ px: 4, py: 2, display: 'flex', alignItems: 'center', opacity: 0.5 }}>
                <Typography sx={{ flex: 2, fontSize: '0.75rem', fontWeight: 900, color: textColor, letterSpacing: '1px' }}>GURUH NOMI</Typography>
                <Typography sx={{ flex: 2, fontSize: '0.75rem', fontWeight: 900, color: textColor, letterSpacing: '1px' }}>YO'NALISH (KURS)</Typography>
                <Typography sx={{ flex: 1, fontSize: '0.75rem', fontWeight: 900, color: textColor, letterSpacing: '1px' }}>USTOZ</Typography>
                <Typography sx={{ width: 100, fontSize: '0.75rem', fontWeight: 900, color: textColor, letterSpacing: '1px', textAlign: 'right' }}>STATUS</Typography>
              </Box>
            )}

            {groups.length > 0 ? groups.map((g) => (
              <Paper 
                key={g.id} 
                sx={{ 
                  p: { xs: 3, md: 4 }, 
                  background: cardBg, 
                  borderRadius: '1.5rem', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'flex-start', md: 'center' },
                  gap: 3,
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Group Icon & Name */}
                <Box sx={{ flex: 2, display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: '1rem', background: `${accentBlue}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', shrink: 0 }}>
                     <GroupIcon sx={{ color: accentBlue }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 900, color: textColor }}>{g.name}</Typography>
                </Box>

                {/* Course */}
                <Box sx={{ flex: 2, width: '100%' }}>
                  {!isMobile && <Typography variant="caption" sx={{ color: subTextColor, fontWeight: 700, display: 'block', mb: 0.5, uppercase: true }}>YO'NALISH</Typography>}
                  <Typography sx={{ color: accentBlue, fontWeight: 900, fontSize: '0.95rem' }}>{g.course.title}</Typography>
                </Box>

                {/* Mentor */}
                <Box sx={{ flex: 1, width: '100%' }}>
                  {!isMobile && <Typography variant="caption" sx={{ color: subTextColor, fontWeight: 700, display: 'block', mb: 0.5 }}>USTOZ</Typography>}
                  <Typography sx={{ color: textColor, fontWeight: 700 }}>{g.mentorName || 'TAYINLANMAGAN'}</Typography>
                </Box>

                {/* Status Badge */}
                <Box sx={{ width: { xs: '100%', md: 100 }, textAlign: { xs: 'left', md: 'right' } }}>
                   <Chip label="ACTIVE" size="small" sx={{ fontWeight: 900, fontSize: '10px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }} />
                </Box>
              </Paper>
            )) : <Paper sx={{ p: 10, textAlign: 'center', background: cardBg, borderRadius: '2rem' }}>Siz hali hech qanday guruhga a'zo emassiz.</Paper>}
          </Box>
        )}

        {activeTab === 'assignments' && (
          <Box sx={{ maxWidth: 800 }}>
            {assignments.map(a => (
              <Paper key={a.id} sx={{ p: 4, mb: 3, background: cardBg, borderRadius: '2rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Typography variant="h6" sx={{ fontWeight: 900, color: textColor }}>{a.title}</Typography>
                <Typography sx={{ color: subTextColor, mb: 3 }}>{a.description}</Typography>
                <Divider sx={{ my: 2, opacity: 0.1 }} />
                {a.submissions?.[0] ? (
                   <Chip label="TOPSHIRILDI" color="success" sx={{ fontWeight: 900 }} />
                ) : (
                  <Button onClick={() => setSelectedAssignment(a)} variant="outlined" sx={{ borderRadius: '1rem', fontWeight: 900 }}>Vazifa topshirish</Button>
                )}
              </Paper>
            ))}
          </Box>
        )}

        {/* Submission Modal */}
        {selectedAssignment && (
          <Box sx={{ position: 'fixed', inset: 0, zIndex: 5000, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
            <Paper sx={{ maxWidth: 500, width: '100%', p: 4, borderRadius: '2rem', background: theme === 'dark' ? '#0c1220' : '#fff' }}>
              <Typography variant="h5" sx={{ fontWeight: 900, mb: 3 }}>Vazifa: {selectedAssignment.title}</Typography>
              <TextField 
                fullWidth multiline rows={4} label="Izoh yoki matnli javob" 
                value={subText} onChange={e => setSubText(e.target.value)} 
                sx={{ 
                  mb: 3, 
                  '& .MuiOutlinedInput-root': { borderRadius: '1rem' },
                  '& .MuiOutlinedInput-input': { color: textColor }
                }}
              />
              <Button component="label" fullWidth variant="outlined" startIcon={<CloudUploadIcon />} sx={{ mb: 3, borderRadius: '1rem', p: 2 }}>
                PDF Fayl yuklash (optional)
                <input type="file" hidden accept="application/pdf" onChange={e => setSubFile(e.target.files[0])} />
              </Button>
              {subFile && <Typography sx={{ mb: 2, color: accentBlue, fontSize: '0.8rem' }}>✓ {subFile.name}</Typography>}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button fullWidth onClick={() => setSelectedAssignment(null)} sx={{ borderRadius: '1rem', color: subTextColor }}>Bekor qilish</Button>
                <Button fullWidth onClick={handleSubmission} variant="contained" sx={{ borderRadius: '1rem', background: accentBlue }}>Yuborish</Button>
              </Box>
            </Paper>
          </Box>
        )}
      </Box>
    </Box>
  );
}
