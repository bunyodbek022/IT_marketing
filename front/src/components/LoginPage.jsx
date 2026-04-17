import { useState } from 'react';
import { TextField, Button, IconButton, InputAdornment, Box, Paper } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage({ onLogin, onBack }) {
  const { theme } = useTheme();
  const { t } = useLang();
  const navigate = useNavigate();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const res = await axios.post('http://localhost:3000/auth/login', {
        username,
        password
      });

      const { user, access_token } = res.data;
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(user));
      
      onLogin(user); // Pass user info back to App.jsx

      if (user.role === 'ADMIN' || user.role === 'SUPERADMIN') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Login yoki parol xato";
      setErrorMessage(msg);
      setTimeout(() => setErrorMessage(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const subTextColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const bgColor = theme === 'dark' ? '#08080c' : '#ffffff';

  return (
    <div className="fixed inset-0 z-[3000] flex bg-primary overflow-hidden transition-colors duration-500" style={{ background: bgColor }}>
      
      {/* Left Side: Professional Image */}
      <div className="hidden lg:block lg:w-1/2 h-full relative overflow-hidden bg-[#0c1220]">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200" 
          alt="Login Background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-[#2563eb]/10 backdrop-blur-[2px]" />
        <div className="absolute top-12 left-12 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center text-xl font-black text-white border border-white/20">Y</div>
            <span className="text-xl font-black text-white tracking-widest uppercase">Yuksalish</span>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-6 lg:p-20 relative">
        <IconButton 
          onClick={onBack}
          sx={{ 
            position: 'absolute', top: { xs: 20, lg: 40 }, left: { xs: 20, lg: 40 }, 
            color: textColor, border: '1px solid rgba(255,255,255,0.1)',
            '&:hover': { background: 'rgba(37,99,235,0.05)', borderColor: '#2563eb' }
          }}
        >
          <ArrowBackIcon />
        </IconButton>

        <Box sx={{ maxWidth: 440, width: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="mb-10">
            <h1 className="text-5xl lg:text-7xl font-black leading-tight" style={{ color: textColor }}>
              HUSH <span className="text-[#2563eb]">KELIBSIZ</span>
            </h1>
            <p className="text-sm font-bold uppercase tracking-[2px]" style={{ color: subTextColor }}>
              Tizimga xavfsiz kirish
            </p>
          </div>

          <Box component="form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Username"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={!!errorMessage}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '1.25rem',
                  color: textColor,
                  fontWeight: 600,
                  height: 64,
                  background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  '& input': { color: textColor },
                  '& fieldset': { borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
                  '&:hover fieldset': { borderColor: '#2563eb' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiInputLabel-root': { color: subTextColor, fontWeight: 700 },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' }
              }}
            />

            <TextField
              fullWidth
              label="Parol"
              type={showPass ? 'text' : 'password'}
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!errorMessage}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)} edge="end" sx={{ color: subTextColor }}>
                      {showPass ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '1.25rem',
                  color: textColor,
                  fontWeight: 600,
                  height: 64,
                  background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  '& input': { color: textColor },
                  '& fieldset': { borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
                  '&:hover fieldset': { borderColor: '#2563eb' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiInputLabel-root': { color: subTextColor, fontWeight: 700 },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' }
              }}
            />

            {errorMessage && (
              <div className="p-3 mb-2 rounded-xl text-xs font-black text-center" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                {errorMessage.toUpperCase()}
              </div>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 2.2, borderRadius: '1.5rem', fontWeight: 900,
                background: errorMessage ? '#ef4444' : '#2563eb',
                '&:hover': { background: errorMessage ? '#dc2626' : '#1d4ed8', transform: 'translateY(-3px)' }
              }}
            >
              {loading ? "KIRILMOQDA..." : "TIZIMGA KIRISH"}
            </Button>

            <p className="text-center text-sm font-medium mt-4" style={{ color: subTextColor }}>
              Akkauntingiz yo'qmi? <span className="text-[#2563eb] font-bold cursor-pointer" onClick={() => navigate('/register')}>Ro'yxatdan o'tish</span>
            </p>
          </Box>
        </Box>
      </div>
    </div>
  );
}
