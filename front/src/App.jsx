import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import News from './components/News';
import About from './components/About';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import CourseEnrollModal from './components/CourseEnrollModal';
import AdminPanel from './components/AdminPanel';
import StudentPanel from './components/StudentPanel';
import TelegramIcon from '@mui/icons-material/Telegram';
import CallIcon from '@mui/icons-material/Call';

export default function App() {
  const [user, setUser] = useState(null);
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Check login on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const handleCourseOpen = (course) => {
    setSelectedCourse(course);
    setCourseModalOpen(true);
  };

  const MainLayout = ({ children }) => (
    <>
      <Navbar user={user} />
      <main className="min-h-screen">
        {children}
      </main>
      
      <div className="fixed bottom-6 right-6 z-[1000] flex flex-col gap-3">
        <a href="https://t.me/muzaffarxonsamadov" target="_blank" rel="noreferrer" className="tele-pulse w-14 h-14 rounded-full bg-[#2563eb] flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform"><TelegramIcon /></a>
        <a href="tel:+998991408105" className="pulse-soft w-14 h-14 rounded-full bg-[#10b981] flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform"><CallIcon /></a>
      </div>

      <CourseEnrollModal
        open={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        course={selectedCourse}
      />
    </>
  );

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPERADMIN';
  const isStudent = user?.role === 'STUDENT';

  return (
    <Routes>
      <Route path="/" element={<MainLayout><Hero /></MainLayout>} />
      <Route path="/courses" element={<MainLayout><Courses onOpenCourse={handleCourseOpen} /></MainLayout>} />
      <Route path="/news" element={<MainLayout><News /></MainLayout>} />
      <Route path="/about" element={<MainLayout><About /></MainLayout>} />
      
      <Route path="/register" element={<RegisterPage />} />
      
      <Route 
        path="/login" 
        element={
          user 
            ? <Navigate to={isAdmin ? "/admin" : "/student"} /> 
            : <LoginPage onLogin={handleLogin} onBack={() => navigate('/')} />
        } 
      />
      
      <Route 
        path="/admin" 
        element={
          isAdmin 
            ? <AdminPanel onLogout={handleLogout} /> 
            : <Navigate to="/login" />
        } 
      />

      <Route 
        path="/student" 
        element={
          isStudent 
            ? <StudentPanel onLogout={handleLogout} /> 
            : <Navigate to="/login" />
        } 
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
