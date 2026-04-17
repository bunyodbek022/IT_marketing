import { useState } from 'react';
import { TextField, Button, IconButton, InputAdornment, Box, Paper } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useTheme } from '../context/ThemeContext';

export default function AdminLoginPage({ onLogin, onBack }) {
  const { theme } = useTheme();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(false);

  const handleLogin = () => {
    // Hardcoded credentials for demo as per previous implementation
    if (login === 'MuzaffarxonSamarqandlikdasturchi1976' && password === 'TATUDIFtalabasi1981') {
      onLogin();
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const subTextColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const bgColor = theme === 'dark' ? '#08080c' : '#ffffff';
  const cardBg = theme === 'dark' ? '#0c1220' : '#ffffff';

  return (
    <div className="fixed inset-0 z-[3000] flex bg-primary overflow-hidden transition-colors duration-500" style={{ background: bgColor }}>
      
      {/* Left Side: Professional Image */}
      <div className="hidden lg:block lg:w-1/2 h-full relative overflow-hidden bg-[#0c1220]">
        <img 
          src="/admin_login_bg.png" 
          alt="Admin Login Background" 
          className="w-full h-full object-cover scale-105"
        />
        {/* Overlay to blend with theme */}
        <div className="absolute inset-0 bg-[#2563eb]/10 backdrop-blur-[2px]" />
        
        {/* Branding on top of image */}
        <div className="absolute top-12 left-12 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center text-xl font-black text-white border border-white/20">
                Y
            </div>
            <span className="text-xl font-black text-white tracking-widest uppercase">Yuksalish</span>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-6 lg:p-20 relative">
        
        {/* Back Button */}
        <IconButton 
          onClick={onBack}
          sx={{ 
            position: 'absolute', top: { xs: 20, lg: 40 }, left: { xs: 20, lg: 40 }, 
            color: textColor, border: '1px solid var(--border-color)',
            '&:hover': { background: 'rgba(37,99,235,0.05)', borderColor: '#2563eb' }
          }}
        >
          <ArrowBackIcon />
        </IconButton>

        <Box sx={{ maxWidth: 440, width: '100%', display: 'flex', flexDirection: 'column' }}>
          
          <div className="mb-10">
            <h1 className="text-5xl lg:text-7xl font-black leading-tight drop-shadow-sm" 
              style={{ color: 'var(--text-primary)' }}>
              HUSH <span className="text-[#2563eb]">KELIBSIZ</span>
            </h1>
            <p className="text-sm font-bold uppercase tracking-[2px]" style={{ color: subTextColor }}>
              Boshqaruv paneliga xavfsiz kirish
            </p>
          </div>

          <Box component="form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Login"
              variant="outlined"
              autoComplete="username"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              error={error}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '1.25rem',
                  color: textColor,
                  fontWeight: 600,
                  height: 64,
                  background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  '& fieldset': { borderColor: 'var(--border-color)' },
                  '&:hover fieldset': { borderColor: '#2563eb' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiInputLabel-root': { color: subTextColor, fontWeight: 700, mt: 0.5 },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' }
              }}
            />

            <TextField
              fullWidth
              label="Parol"
              type={showPass ? 'text' : 'password'}
              variant="outlined"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={error}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass(!showPass)} edge="end" sx={{ color: subTextColor }}>
                        {showPass ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '1.25rem',
                  color: textColor,
                  fontWeight: 600,
                  height: 64,
                  background: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  '& fieldset': { borderColor: 'var(--border-color)' },
                  '&:hover fieldset': { borderColor: '#2563eb' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiInputLabel-root': { color: subTextColor, fontWeight: 700, mt: 0.5 },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' }
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              className={error ? 'shake' : ''}
              sx={{
                mt: 2,
                py: 2.2,
                borderRadius: '1.5rem',
                fontWeight: 900,
                fontSize: '1rem',
                background: error ? '#ef4444' : '#2563eb',
                boxShadow: error ? '0 10px 25px rgba(239,68,68,0.2)' : '0 10px 25px rgba(37,99,235,0.2)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': { 
                  background: error ? '#dc2626' : '#1d4ed8',
                  transform: 'translateY(-3px)',
                  boxShadow: error ? '0 20px 40px rgba(239,68,68,0.3)' : '0 20px 40px rgba(37,99,235,0.3)'
                }
              }}
            >
              TIZIMGA KIRISH
            </Button>

            {error ? (
              <p className="text-[#ef4444] text-xs font-black uppercase tracking-widest text-center mt-2 animate-pulse">
                Xatolik! Ma'lumotlarni tekshiring.
              </p>
            ) : (
                <p className="text-center text-xs font-bold mt-4" style={{ color: subTextColor }}>
                    Xavfsizlik yuzasidan barcha harakatlar qayd etiladi.
                </p>
            )}
          </Box>
          
          {/* Footer inside right side */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[3px] opacity-30 whitespace-nowrap" style={{ color: textColor }}>
            © {new Date().getFullYear()} Yuksalish IT Academy • Security Portal
          </div>
        </Box>
      </div>
    </div>
  );
}
