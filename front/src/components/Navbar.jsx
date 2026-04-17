import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useTheme } from '../context/ThemeContext';
import {
  AppBar, Toolbar, Button, IconButton, Menu, MenuItem, Drawer, List, ListItem, ListItemText, Divider
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';

export default function Navbar({ user }) {
  const { lang, setLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLangOpen = (e) => setAnchorEl(e.currentTarget);
  const handleLangClose = (val) => {
    if (val) setLang(val);
    setAnchorEl(null);
  };

  const navItems = [
    { key: 'home',    path: '/',        label: 'n-home' },
    { key: 'courses', path: '/courses', label: 'n-courses' },
    { key: 'news',    path: '/news',    label: 'n-news' },
    { key: 'about',   path: '/about',   label: 'n-about' }
  ];

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentPath = location.pathname;

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{ 
          background: 'var(--glass-bg)', 
          backdropFilter: 'blur(16px)', 
          borderBottom: '1px solid var(--border-color)', 
          boxShadow: '0 4px 20px var(--shadow)',
          zIndex: 1200
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, lg: 8 }, minHeight: '80px' }}>

          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNav('/')}>
            <div className="w-12 h-12 rounded-2xl bg-[#2563eb] flex items-center justify-center text-xl font-black text-white shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-110">
              Y
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>YUKSALISH</span>
              <span className="text-[10px] text-[#2563eb] font-bold tracking-[3px] mt-0.5 uppercase">IT Academy</span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map(item => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.key}
                  onClick={() => handleNav(item.path)}
                  className={`relative py-2 text-[0.95rem] font-bold uppercase tracking-widest transition-all duration-300 border-none cursor-pointer
                    ${isActive 
                      ? 'text-[#2563eb]' 
                      : 'text-gray-500 hover:text-[#2563eb]'
                    }`}
                >
                  {t(item.label)}
                  {/* Underline indicator */}
                  <span className={`absolute bottom-0 left-0 h-[4px] bg-[#2563eb] rounded-full transition-all duration-300 ${isActive ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 lg:gap-3">
            {/* Theme Toggle */}
            <IconButton 
              onClick={toggleTheme} 
              sx={{ color: theme === 'dark' ? '#fbbf24' : '#4b5563', mr: 1 }}
            >
              {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {/* Language switch */}
            <Button
              variant="outlined"
              onClick={handleLangOpen}
              sx={{
                color: 'var(--text-primary)',
                borderColor: 'var(--border-color)',
                borderRadius: '0.875rem',
                textTransform: 'uppercase',
                fontWeight: 900,
                fontSize: '0.75rem',
                minWidth: 55,
                py: 0.8,
                '&:hover': { borderColor: '#2563eb', background: 'rgba(37,99,235,0.05)' }
              }}
            >
              {lang}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handleLangClose()}
              PaperProps={{ 
                sx: { 
                  background: 'var(--bg-secondary)', 
                  color: 'var(--text-primary)', 
                  border: '1px solid var(--border-color)',
                  mt: 1,
                  borderRadius: '1rem',
                  boxShadow: '0 10px 30px var(--shadow)'
                } 
              }}
            >
              <MenuItem onClick={() => handleLangClose('uz')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇺🇿 O'zbek</MenuItem>
              <MenuItem onClick={() => handleLangClose('en')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇺🇸 English</MenuItem>
              <MenuItem onClick={() => handleLangClose('ru')} sx={{ fontSize: '0.85rem', fontWeight: 700 }}>🇷🇺 Русский</MenuItem>
            </Menu>

            {/* Login / Register button */}
            <Button
              variant="contained"
              onClick={() => {
                if (user) {
                  navigate(user.role === 'ADMIN' || user.role === 'SUPERADMIN' ? '/admin' : '/student');
                } else {
                  navigate('/login');
                }
              }}
              sx={{
                display: { xs: 'none', lg: 'flex' },
                background: '#2563eb',
                borderRadius: '0.875rem',
                fontWeight: 900,
                fontSize: '0.75rem',
                px: 3,
                py: 1.1,
                boxShadow: '0 4px 15px rgba(37,99,235,0.2)',
                ml: 1,
                '&:hover': { background: '#1d4ed8', transform: 'translateY(-1px)' }
              }}
            >
              {user ? 'KABINET' : "KIRISH / RO'YXATDAN O'TISH"}
            </Button>

            {/* Mobile menu button */}
            <IconButton sx={{ color: 'var(--text-primary)', display: { xs: 'flex', lg: 'none' }, ml: 1 }} onClick={() => setMobileOpen(true)}>
              <MenuIcon fontSize="medium" />
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ 
          sx: { 
            background: 'var(--bg-primary)', 
            width: '280px', 
            color: 'var(--text-primary)', 
            borderLeft: '1px solid var(--border-color)' 
          } 
        }}
      >
        <div className="p-6 flex justify-between items-center">
          <span className="text-xl font-black text-[#2563eb] tracking-tighter">MENYU</span>
          <IconButton onClick={() => setMobileOpen(false)} sx={{ color: 'var(--text-primary)' }}>
            <CloseIcon />
          </IconButton>
        </div>
        <Divider sx={{ borderColor: 'var(--border-color)' }} />
        <List sx={{ pt: 2, px: 2 }}>
          {navItems.map(item => {
            const isActive = currentPath === item.path;
            return (
              <ListItem
                button="true"
                key={item.key}
                onClick={() => handleNav(item.path)}
                sx={{
                  borderRadius: '1rem',
                  mb: 1,
                  background: isActive ? 'rgba(37,99,235,0.1)' : 'transparent',
                  borderLeft: isActive ? '4px solid #2563eb' : '4px solid transparent',
                }}
              >
                <ListItemText
                  primary={t(item.label)}
                  sx={{ 
                    '& span': { 
                      fontWeight: isActive ? 900 : 700, 
                      fontSize: '1rem', 
                      color: isActive ? '#2563eb' : 'var(--text-secondary)',
                      textTransform: 'uppercase'
                    } 
                  }}
                />
              </ListItem>
            );
          })}
          <Divider sx={{ borderColor: 'var(--border-color)', my: 3 }} />
          <ListItem 
            button="true" 
            onClick={() => {
              if (user) {
                handleNav(user.role === 'ADMIN' || user.role === 'SUPERADMIN' ? '/admin' : '/student');
              } else {
                handleNav('/login');
              }
            }} 
            sx={{ 
              borderRadius: '1rem', 
              background: 'rgba(37,99,235,0.1)',
              border: '1px dashed #2563eb'
            }}
          >
            <ListItemText 
              sx={{ '& span': { color: '#2563eb', fontWeight: 900 } }} 
              primary={user ? "⚙ KABINET" : "👤 KIRISH / RO'YXATDAN O'TISH"} 
            />
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
