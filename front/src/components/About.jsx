import { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { useTheme } from '../context/ThemeContext';
import { IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TelegramIcon from '@mui/icons-material/Telegram';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const aboutImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800"
];

export default function About() {
  const { t } = useLang();
  const { theme } = useTheme();
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setImgIdx(i => (i + 1) % aboutImages.length), 8000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setImgIdx(i => (i - 1 + aboutImages.length) % aboutImages.length);
  const next = () => setImgIdx(i => (i + 1) % aboutImages.length);

  return (
    <section className="px-4 lg:px-8 max-w-7xl mx-auto pb-20 pt-44 lg:pt-52">

      {/* Biz haqimizda blok */}
      <div className="glass p-8 lg:p-16 rounded-[3.5rem] relative overflow-hidden border-none shadow-2xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Matn */}
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl lg:text-5xl font-black text-[#2563eb] tracking-tight">
              {t('a-h2')}
            </h2>
            <p className="leading-relaxed text-lg lg:text-xl italic border-l-4 border-[#2563eb]/20 pl-6" 
               style={{ color: 'var(--text-secondary)' }}>
              "Akademiyamiz 2020-yilda tashkil etilgan bo'lib, hozirgi kunga qadar 2000 dan ortiq
              muvaffaqiyatli bitiruvchilarni chiqardi. Bizning asosiy ustunligimiz – amaliy bilim
              va kuchli networking."
            </p>

            {/* Statistika - Blue only */}
            <div className="flex gap-6 mt-4">
              <div className="glass-card p-6 flex-1 text-center pointer-events-none select-none border-none shadow-md">
                <p className="text-4xl font-black text-[#2563eb]">5+</p>
                <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>yillik tajriba</p>
              </div>
              <div className="glass-card p-6 flex-1 text-center pointer-events-none select-none border-none shadow-md">
                <p className="text-4xl font-black text-[#2563eb]">50+</p>
                <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>mentorlar</p>
              </div>
              <div className="glass-card p-6 flex-1 text-center pointer-events-none select-none border-none shadow-md">
                <p className="text-4xl font-black text-[#2563eb]">2000+</p>
                <p className="text-[10px] uppercase font-black tracking-widest mt-2" style={{ color: 'var(--text-secondary)' }}>bitiruvchilar</p>
              </div>
            </div>
          </div>

          {/* Rasm slider */}
          <div className="relative mt-10 lg:mt-0">
            <div className="slider-img h-80 lg:h-[480px] rounded-[3rem] overflow-hidden border shadow-2xl" 
                 style={{ borderColor: 'var(--border-color)' }}>
              <img
                src={aboutImages[imgIdx]}
                alt="About Academy"
                className="w-full h-full object-cover transition-opacity duration-700"
              />
            </div>
            {/* Dot indicators */}
            <div className="flex justify-center gap-3 mt-8">
              {aboutImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === imgIdx ? 'w-10 bg-[#2563eb]' : 'w-2 bg-[#2563eb]/20'
                  }`}
                />
              ))}
            </div>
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
      </div>

      {/* Xarita va aloqa */}
      <div className="mt-12 grid lg:grid-cols-2 gap-8">
        {/* Xarita */}
        <div className="glass-card p-8 border-none shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/5 flex items-center justify-center">
              <LocationOnIcon sx={{ color: '#2563eb' }} />
            </div>
            <h3 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>Joylashuv</h3>
          </div>
          <div className="map-wrap border rounded-[2rem] overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5778.191500011689!2d69.2789734098447!3d41.34234636115172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b534175ed31%3A0x52a8f9d9414a2ad8!2z0KLQsNGI0LrQtdC90YLRgdC60LjQuSDRg9C90LjQstC10YDRgdC40YLQtdGCINC40L3RhNC-0YDQvNCw0YbQuNC-0L3QvdGL0YUg0YLQtdGF0L3QvtC70L7Qs9C40Lkg0LjQvNC10L3QuCDQnNGD0YXQsNC80LzQsNC00LAg0LDQuy3QpdC-0YDQsNC30LzQuNC5!5e0!3m2!1sru!2s!4v1773137961493!5m2!1sru!2s"
              loading="lazy"
              title="Location"
            />
          </div>
          <div className="flex gap-4 mt-6">
            <a href="https://maps.google.com/?q=TATU" target="_blank" rel="noreferrer"
               className="flex-1 bg-[#2563eb]/5 py-3 rounded-2xl text-center text-[#2563eb] font-black hover:bg-[#2563eb] hover:text-white transition-all">
              Google Maps
            </a>
            <a href="https://yandex.com/maps/?text=TATU" target="_blank" rel="noreferrer"
               className="flex-1 bg-[#2563eb]/5 py-3 rounded-2xl text-center text-[#2563eb] font-black hover:bg-[#2563eb] hover:text-white transition-all">
              Yandex Maps
            </a>
          </div>
        </div>

        {/* Aloqa */}
        <div className="glass-card p-8 border-none shadow-xl flex flex-col gap-8">
          {/* Ish vaqti */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2563eb]/5 flex items-center justify-center shrink-0">
              <AccessTimeIcon sx={{ color: '#2563eb' }} />
            </div>
            <div>
              <h3 className="font-black text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Ish vaqti</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Dushanba – Juma: <span className="font-black" style={{ color: 'var(--text-primary)' }}>09:00 – 20:00</span><br />
                Shanba: <span className="font-black" style={{ color: 'var(--text-primary)' }}>10:00 – 16:00</span>
              </p>
            </div>
          </div>

          <div className="h-px w-full" style={{ background: 'var(--border-color)' }} />

          {/* Telefon */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2563eb]/5 flex items-center justify-center shrink-0">
              <PhoneIcon sx={{ color: '#2563eb' }} />
            </div>
            <div>
              <h3 className="font-black text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Telefon</h3>
              <a href="tel:+998991408105"
                 className="text-[#2563eb] text-2xl font-black hover:scale-105 transition-transform inline-block">
                +998 99 140 81 05
              </a>
            </div>
          </div>

          <div className="h-px w-full" style={{ background: 'var(--border-color)' }} />

          {/* Ijtimoiy tarmoqlar - Simplified labels */}
          <div>
            <h3 className="font-black text-lg mb-6 uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>Ijtimoiy tarmoqlar</h3>
            <div className="flex gap-4">
              <a href="https://instagram.com/yuksalish_it" target="_blank" rel="noreferrer"
                 className="w-14 h-14 rounded-2xl bg-blue-600/5 border border-blue-600/10 flex items-center justify-center hover:bg-[#2563eb] hover:text-white transition-all group">
                <InstagramIcon className="text-[#2563eb] group-hover:text-white" />
              </a>
              <a href="https://facebook.com/yuksalish" target="_blank" rel="noreferrer"
                 className="w-14 h-14 rounded-2xl bg-blue-600/5 border border-blue-600/10 flex items-center justify-center hover:bg-[#2563eb] hover:text-white transition-all group">
                <FacebookIcon className="text-[#2563eb] group-hover:text-white" />
              </a>
              <a href="https://t.me/yuksalish_admin" target="_blank" rel="noreferrer"
                 className="w-14 h-14 rounded-2xl bg-blue-600/5 border border-blue-600/10 flex items-center justify-center hover:bg-[#2563eb] hover:text-white transition-all group">
                <TelegramIcon className="text-[#2563eb] group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
