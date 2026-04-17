import { Dialog, DialogContent, TextField, Button, IconButton, InputAdornment, Box, Chip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import SchoolIcon from '@mui/icons-material/School';
import PlayCircleOutlinedIcon from '@mui/icons-material/PlayCircleOutlined';
import { useLang } from '../context/LangContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CourseEnrollModal({ open, onClose, course }) {
  const { t } = useLang();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      color: '#fff',
      background: 'rgba(255,255,255,0.04)',
      borderRadius: '0.875rem',
      '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
      '&:hover fieldset': { borderColor: 'rgba(59,130,246,0.5)' },
      '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
    },
    '& .MuiInputLabel-root': { color: '#9ca3af' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#60a5fa' },
  };

  const submitLead = () => {
    if (!name.trim() || !phone.trim()) return;
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({
      name: name.trim(),
      phone: phone.trim(),
      course: course.name,
      status: 'new',
      id: Date.now(),
      date: new Date().toLocaleString()
    });
    localStorage.setItem('leads', JSON.stringify(leads));
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setShowVideo(false);
    }, 300);
  };

  const isYoutube = course?.video?.includes('youtube.com') || course?.video?.includes('youtu.be');

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: 'rgba(12, 15, 25, 0.97)',
          backdropFilter: 'blur(30px)',
          color: '#fff',
          borderRadius: '2.5rem',
          border: '1px solid rgba(255,255,255,0.1)',
          backgroundImage: 'none'
        }
      }}
    >
      <DialogContent sx={{ p: { xs: 3, lg: 6 }, position: 'relative' }}>
        <IconButton
          sx={{ position: 'absolute', top: 20, right: 20, color: '#6b7280', '&:hover': { color: '#ef4444' } }}
          onClick={handleClose}
        >
          <CloseIcon />
        </IconButton>

        {submitted ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 text-5xl mx-auto mb-6">✓</div>
            <h3 className="text-3xl font-black mb-3">Ariza yuborildi!</h3>
            <p className="text-gray-400 text-sm mb-10 max-w-sm mx-auto">
              Tez orada siz bilan bog'lanamiz, <span className="text-blue-400 font-bold">{name}</span>. Yuksalishni tanlaganingiz uchun rahmat!
            </p>
            <Button
              variant="contained"
              onClick={handleClose}
              sx={{ borderRadius: '1.25rem', px: 8, py: 1.8, fontWeight: 900, background: '#2563eb' }}
            >
              Yopish
            </Button>
          </div>
        ) : (
          <>
            <div className="grid lg:grid-cols-2 gap-10 mb-10 items-start">
              {/* Media Section */}
              <div className="relative group">
                <div className="slider-img h-64 lg:h-80 rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
                  {showVideo && course?.video ? (
                    isYoutube ? (
                         <iframe 
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${course.video.split('v=')[1]?.split('&')[0] || course.video.split('/').pop()}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                         ></iframe>
                    ) : (
                        <video src={course.video} controls autoPlay className="w-full h-full object-cover" />
                    )
                  ) : (
                    <img src={course?.img || ''} alt={course?.name || ''} className="w-full h-full object-cover" />
                  )}
                </div>

                {course?.video && !showVideo && (
                    <Button
                        onClick={() => setShowVideo(true)}
                        startIcon={<PlayCircleOutlinedIcon />}
                        sx={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            background: 'rgba(37,99,235,0.8)', color: '#fff', px: 4, py: 2, borderRadius: '2rem',
                            fontWeight: 900, backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)',
                            '&:hover': { background: '#2563eb', transform: 'translate(-50%, -55%)' },
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Videoni ko'rish
                    </Button>
                )}
                
                {showVideo && (
                    <Button
                        onClick={() => setShowVideo(false)}
                        sx={{ position: 'absolute', bottom: 10, right: 10, color: '#fff', background: 'rgba(0,0,0,0.5)', borderRadius: '1rem', fontSize: '10px', fontWeight: 900, px: 2 }}
                    >
                        Rasmni ko'rish
                    </Button>
                )}
              </div>

              {/* Info Section */}
              <div className="flex flex-col gap-5 pt-2">
                <Box>
                  <Chip label="AKADEYMIYA KURSI" size="small" sx={{ fontWeight: 900, background: 'rgba(37,99,235,0.1)', color: '#60a5fa', mb: 2, borderRadius: '6px' }} />
                  <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-4 tracking-tighter">{course?.name || '...'}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">{course?.full || course?.desc || '...'}</p>
                </Box>
                
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-3xl">
                   <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 font-black text-xl">
                      💰
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kurs Narxi</p>
                      <p className="text-2xl font-black text-blue-400">{course?.price || '0'} UZS</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="bg-white/3 border border-white/6 rounded-[2.5rem] p-8 lg:p-12 text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <SchoolIcon sx={{ color: '#60a5fa', fontSize: 24 }} />
                </div>
                <h3 className="text-2xl font-black">Ta'limni boshlang</h3>
              </div>
              
              <p className="text-gray-400 mb-8 max-w-sm mx-auto font-medium">
                Ushbu kursga yozilish uchun tizimdan ro'yxatdan o'ting. Kursga kirish admin tomonidan tasdiqlanganidan so'ng faollashadi.
              </p>

              <Button
                fullWidth
                variant="contained"
                onClick={() => {
                  onClose();
                  navigate(`/register?courseId=${course.id}`);
                }}
                sx={{
                  py: 2.5, borderRadius: '1.5rem', fontWeight: 900, fontSize: '1.1rem',
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  boxShadow: '0 8px 25px rgba(37,99,235,0.2)',
                  '&:hover': { background: '#1d4ed8', transform: 'translateY(-3px)' }
                }}
              >
                RO'YXATDAN O'TISH →
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
