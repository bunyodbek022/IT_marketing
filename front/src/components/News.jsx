import { useLang } from '../context/LangContext';
import { useState } from 'react';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

export default function News() {
  const { t } = useLang();
  const [news] = useState(() => JSON.parse(localStorage.getItem('news') || '[]'));
  const [expanded, setExpanded] = useState({});

  const toggle = (idx) => setExpanded(prev => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <section className="px-4 lg:px-8 max-w-7xl mx-auto pb-20 pt-44 lg:pt-52">
      {/* Sarlavha */}
      <div className="mb-12 lg:mb-16">
        <h2 className="text-5xl lg:text-6xl font-black drop-shadow-sm" style={{ color: 'var(--text-primary)' }}>
          {t('n-h2')}
        </h2>
        <p className="text-sm mt-3 font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
          So'nggi voqealar va e'lonlar
        </p>
        <div className="w-20 h-1.5 bg-[#2563eb] rounded-full mt-5"></div>
      </div>

      {/* Yangiliklar ro'yxati */}
      <div className="flex flex-col gap-6 lg:gap-8">
        {news.length === 0 ? (
          <div className="glass-card p-16 text-center border-none">
            <div className="text-6xl mb-6">📰</div>
            <p className="text-xl font-black mb-1" style={{ color: 'var(--text-primary)' }}>Hozircha yangiliklar yo'q</p>
            <p className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Admin panel orqali yangilik qo'shing
            </p>
          </div>
        ) : (
          news.map((n, idx) => {
            const isExpanded = expanded[idx];
            const isLong = n.desc.length > 200;
            const shortDesc = isLong ? n.desc.slice(0, 200) + '...' : n.desc;

            return (
              <div key={idx} className="glass-card p-6 lg:p-10 flex flex-col lg:flex-row gap-8 items-start border-none">
                {/* Rasm */}
                <div className="slider-img w-full lg:w-72 h-48 lg:h-44 rounded-[2.5rem] overflow-hidden flex-shrink-0 border border-white/5 shadow-xl">
                  <img
                    src={n.img}
                    alt={n.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Matn qismi */}
                <div className="flex flex-col justify-between flex-1 gap-4">
                  <div>
                    {/* Sana - Blue Only */}
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-[#2563eb] mb-3">
                      <CalendarTodayIcon sx={{ fontSize: 14 }} />
                      <span>{n.date}</span>
                    </div>

                    {/* Sarlavha */}
                    <h4 className="font-black text-2xl lg:text-3xl leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                      {n.title}
                    </h4>

                    {/* Matn */}
                    <p className="text-sm lg:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {isExpanded ? n.desc : shortDesc}
                    </p>
                  </div>

                  {isLong && (
                    <button
                      onClick={() => toggle(idx)}
                      className="text-[#2563eb] text-xs font-black uppercase tracking-widest mt-4 hover:text-blue-700 transition-all flex items-center gap-2"
                    >
                      <span>{isExpanded ? t('hide') : t('read-more')}</span>
                      <span className="text-lg">{isExpanded ? '↑' : '↓'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
