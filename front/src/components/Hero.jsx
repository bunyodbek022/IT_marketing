import { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { useTheme } from '../context/ThemeContext';
import { IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useNavigate } from 'react-router-dom';

const images = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000"
];

export default function Hero() {
  const { t } = useLang();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setImgIdx(i => (i + 1) % images.length), 10000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setImgIdx(i => (i - 1 + images.length) % images.length);
  const next = () => setImgIdx(i => (i + 1) % images.length);

  return (
    <section className="pt-48 lg:pt-56 pb-20 px-4 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* Sol taraf — matnlar */}
        <div className="flex flex-col gap-6">
          <span className="bg-[#2563eb]/10 text-[#2563eb] px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase inline-block w-fit border border-[#2563eb]/20">
             kelajak kodi
          </span>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight drop-shadow-sm" 
              style={{ color: 'var(--text-primary)' }}>
            {t('hero-h1')}<br />
            <span className="text-[#2563eb]">
              {t('hero-h1-span')}
            </span>
          </h1>

          <p className="text-base lg:text-xl leading-relaxed max-w-lg" 
             style={{ color: 'var(--text-secondary)' }}>
            {t('hero-p')} Kursni bitirganingizdan keyin biz sizni ish bilan ta'minlaymiz.
          </p>

          {/* Statistika kartochkalari - Simplified 2-color */}
          <div className="flex flex-wrap gap-4 mt-2">
            <div className="glass-card p-6 flex-1 min-w-[140px] pointer-events-none select-none border-none shadow-md">
              <h3 className="text-3xl lg:text-4xl font-black text-[#2563eb]">1200+</h3>
              <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>
                {t('s-student')}
              </p>
            </div>
            <div className="glass-card p-6 flex-1 min-w-[140px] pointer-events-none select-none border-none shadow-md">
              <h3 className="text-3xl lg:text-4xl font-black text-[#2563eb]">95%</h3>
              <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>
                {t('s-job')}
              </p>
            </div>
            <div className="glass-card p-6 flex-1 min-w-[140px] pointer-events-none select-none border-none shadow-md">
              <h3 className="text-3xl lg:text-4xl font-black text-[#2563eb]">5+</h3>
              <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>
                Yillik tajriba
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button
             onClick={() => navigate('/register')}
             className="px-10 py-5 bg-[#2563eb] text-white rounded-[1.5rem] font-black text-lg shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
            >
              Ro'yxatdan o'tish →
            </button>
          </div>
        </div>

        {/* O'ng taraf — slider */}
        <div className="relative w-full mt-10 lg:mt-0">
          <div className="slider-img shadow-2xl h-[320px] lg:h-[480px] rounded-[3rem] overflow-hidden border" 
               style={{ borderColor: 'var(--border-color)' }}>
            <img
              src={images[imgIdx]}
              alt="Academy"
              className="w-full h-full object-cover transition-opacity duration-700"
            />
          </div>

          {/* Dot indicators - Blue only */}
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === imgIdx ? 'w-10 bg-[#2563eb]' : 'w-2 bg-[#2563eb]/20'
                }`}
              />
            ))}
          </div>

          {/* Prev / Next tugmalari */}
          <IconButton
            sx={{ position: 'absolute', left: 20, top: '45%', transform: 'translateY(-50%)', background: 'var(--glass-bg)', color: '#2563eb', backdropFilter: 'blur(10px)', border: '1px solid var(--border-color)', '&:hover': { background: '#2563eb', color: 'white' } }}
            onClick={prev}
          >
            <ArrowBackIosNewIcon fontSize="small" />
          </IconButton>
          <IconButton
            sx={{ position: 'absolute', right: 20, top: '45%', transform: 'translateY(-50%)', background: 'var(--glass-bg)', color: '#2563eb', backdropFilter: 'blur(10px)', border: '1px solid var(--border-color)', '&:hover': { background: '#2563eb', color: 'white' } }}
            onClick={next}
          >
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </div>
      </div>
    </section>
  );
}
