import { useState, useEffect } from 'react';
import { TextField, Button, IconButton, InputAdornment, Box, Paper, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import BadgeIcon from '@mui/icons-material/Badge';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function RegisterPage() {
  const { theme } = useTheme();
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('courseId');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    username: '',
    password: ''
  });
  const [selectedCourseId, setSelectedCourseId] = useState(courseId || '');
  const [dbCourses, setDbCourses] = useState([]);
  const [selectedCourseName, setSelectedCourseName] = useState('');

  const [registered, setRegistered] = useState(false);
  const [regName, setRegName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3000/courses').then(res => {
      setDbCourses(res.data);
      // If courseId from URL matches a DB course, preselect it
      if (courseId) {
        const found = res.data.find(c => c.id === courseId);
        if (found) {
          setSelectedCourseId(found.id);
          setSelectedCourseName(found.title);
        }
      }
    }).catch(() => {});
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:3000/auth/register', {
        ...formData,
        courseId: selectedCourseId || null
      });

      if (res.data.pending) {
        // Show waiting screen - admin must approve
        setRegName(res.data.user.name);
        setRegistered(true);
        setSelectedCourseName(dbCourses.find(c => c.id === selectedCourseId)?.title || '');
      } else {
        // Fallback: if token provided, go to student panel
        localStorage.setItem('token', res.data.access_token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/student');
      }
    } catch (err) {
      setError(err.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const subTextColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const bgColor = theme === 'dark' ? '#08080c' : '#ffffff';
  const accentBlue = '#2563eb';

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '1.25rem',
      color: textColor,
      fontWeight: 600,
      height: 60,
      background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
      '& input': { color: textColor },
      '& fieldset': { borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
      '&:hover fieldset': { borderColor: accentBlue },
      '&.Mui-focused fieldset': { borderColor: accentBlue }
    },
    '& .MuiInputLabel-root': { color: subTextColor, fontWeight: 700 },
    '& .MuiInputLabel-root.Mui-focused': { color: accentBlue }
  };

  // Pending approval screen
  if (registered) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: bgColor }}>
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-8" style={{ fontSize: '3rem' }}>⏳</div>
          <h1 className="text-4xl font-black mb-4" style={{ color: textColor }}>Ariza qabul qilindi!</h1>
          <p className="text-lg font-bold mb-2" style={{ color: '#2563eb' }}>{regName}</p>
          {selectedCourseName && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: 'rgba(37,99,235,0.08)', color: '#2563eb' }}>
              <span style={{ fontSize: '1.1rem' }}>🎓</span>
              <span className="font-bold text-sm">{selectedCourseName}</span>
            </div>
          )}
          <p className="mb-8" style={{ color: subTextColor }}>Arizangiz admin tomonidan ko'rib chiqilmoqda. Tasdiqlangandan so'ng tizimga kirishingiz mumkin bo'ladi.</p>
          <div className="p-6 rounded-2xl mb-8" style={{ background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.2)' }}>
            <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: subTextColor }}>Keyingi qadam</p>
            <p className="font-bold" style={{ color: textColor }}>Admin arizangizni tasdiqlaydi va sizni guruhga qo'shadi. Shundan so'ng login qilishingiz mumkin.</p>
          </div>
          <Button variant="contained" onClick={() => navigate('/login')} sx={{ borderRadius: '1rem', py: 2, px: 6, fontWeight: 900, background: '#2563eb' }}>Kirish sahifasiga o'tish</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:p-10 transition-colors duration-500" style={{ background: bgColor }}>
      <Box sx={{ maxWidth: 500, width: '100%', position: 'relative' }}>
        
        <IconButton 
          onClick={() => navigate('/')} 
          sx={{ position: 'absolute', top: -60, left: 0, color: textColor }}
        >
          <ArrowBackIcon />
        </IconButton>

        <div className="text-center mb-10">
          <h1 className="text-4xl lg:text-5xl font-black mb-3" style={{ color: textColor }}>
            RO'YXATDAN <span className="text-[#2563eb]">O'TISH</span>
          </h1>
          <p className="text-sm font-bold uppercase tracking-[2px]" style={{ color: subTextColor }}>
            Yuksalish talabasiga aylaning
          </p>
        </div>

        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: '2.5rem', 
            background: theme === 'dark' ? '#0c1220' : '#ffffff',
            border: '1px solid',
            borderColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}
        >
          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <TextField
              fullWidth
              label="To'liq ismingiz"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              InputProps={{ startAdornment: <PersonOutlinedIcon sx={{ mr: 1, color: subTextColor }} /> }}
              sx={inputSx}
            />

            <TextField
              fullWidth
              label="Telefon raqami"
              placeholder="+998"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              InputProps={{ startAdornment: <PhoneIcon sx={{ mr: 1, color: subTextColor }} /> }}
              sx={inputSx}
            />

            <TextField
              fullWidth
              label="Username"
              required
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              InputProps={{ startAdornment: <BadgeIcon sx={{ mr: 1, color: subTextColor }} /> }}
              sx={inputSx}
            />

            <TextField
              fullWidth
              label="Parol yarating"
              type={showPass ? 'text' : 'password'}
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass(!showPass)} edge="end" sx={{ color: subTextColor }}>
                        {showPass ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
              sx={inputSx}
            />

            <FormControl fullWidth>
              <InputLabel sx={{ color: subTextColor, fontWeight: 700, '&.Mui-focused': { color: accentBlue } }}>
                Qaysi kursda o'qimoqchisiz?
              </InputLabel>
              <Select
                value={selectedCourseId}
                onChange={e => {
                  setSelectedCourseId(e.target.value);
                  const c = dbCourses.find(x => x.id === e.target.value);
                  setSelectedCourseName(c?.title || '');
                }}
                label="Qaysi kursda o'qimoqchisiz?"
                sx={{
                  borderRadius: '1.25rem',
                  color: textColor,
                  background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: accentBlue },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: accentBlue },
                  '& .MuiSelect-select': { color: textColor }
                }}
              >
                <MenuItem value=""><em style={{ color: subTextColor }}>Hozircha tanlamay qoldhirish</em></MenuItem>
                {dbCourses.map(c => (
                  <MenuItem key={c.id} value={c.id} sx={{ fontWeight: 700 }}>{c.title}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {error && <p className="text-red-500 text-sm font-bold text-center">{error}</p>}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 2.2, borderRadius: '1.25rem', fontWeight: 900, fontSize: '1rem',
                background: accentBlue,
                boxShadow: '0 10px 25px rgba(37,99,235,0.2)',
                mt: 2,
                '&:hover': { background: '#1d4ed8', transform: 'translateY(-2px)' }
              }}
            >
              {loading ? "YUKLANMOQDA..." : "HISOB YARATISH →"}
            </Button>

            <p className="text-center text-sm font-medium mt-4" style={{ color: subTextColor }}>
              Akkauntingiz bormi? <span className="text-[#2563eb] font-bold cursor-pointer" onClick={() => navigate('/login')}>Kirish</span>
            </p>
          </form>
        </Paper>
      </Box>
    </div>
  );
}
