import React from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Newspaper, 
  Video, 
  Users, 
  Settings, 
  LogOut,
  PlusCircle,
  TrendingUp,
  Activity
} from 'lucide-react';
import AdminNews from './admin/AdminNews';
import AdminLessons from './admin/AdminLessons';

const AdminDashboard = () => (
  <div className="p-8 pb-20">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-4xl font-bold gradient-text">Boshqaruv Paneli</h2>
        <p className="text-text-secondary mt-2 text-lg">Ekologiya platformasining umumiy holati va tezkor hisobotlar.</p>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md-grid-cols-3 gap-8">
      {/* Metric 1 */}
      <div className="glass-card flex items-center justify-between group cursor-pointer" style={{ padding: '2rem' }}>
        <div>
          <div className="text-primary text-5xl font-bold mb-2">12</div>
          <div className="text-text-primary text-lg font-medium flex items-center gap-2">
            <TrendingUp size={18} className="text-primary" /> Jami Yangiliklar
          </div>
        </div>
        <div className="rounded-2xl transition-all duration-500 group-hover:scale-110 flex items-center justify-center bg-primary-10" style={{ width: '80px', height: '80px' }}>
          <Newspaper size={36} className="text-primary" />
        </div>
      </div>
      {/* Metric 2 */}
      <div className="glass-card flex items-center justify-between group cursor-pointer" style={{ padding: '2rem' }}>
        <div>
          <div className="text-accent text-5xl font-bold mb-2">24</div>
          <div className="text-text-primary text-lg font-medium flex items-center gap-2">
            <Activity size={18} className="text-accent" /> Videodarslar
          </div>
        </div>
        <div className="rounded-2xl transition-all duration-500 group-hover:scale-110 flex items-center justify-center bg-accent-10" style={{ width: '80px', height: '80px' }}>
          <Video size={36} className="text-accent" />
        </div>
      </div>
      {/* Metric 3 */}
      <div className="glass-card flex items-center justify-between group cursor-pointer" style={{ padding: '2rem' }}>
        <div>
          <div className="text-success text-5xl font-bold mb-2">156</div>
          <div className="text-text-primary text-lg font-medium flex items-center gap-2">
            <Users size={18} className="text-success" /> Faol Foydala...
          </div>
        </div>
        <div className="rounded-2xl transition-all duration-500 group-hover:scale-110 flex items-center justify-center p-4" style={{ width: '80px', height: '80px', background: 'rgba(34, 197, 94, 0.1)' }}>
          <Users size={36} className="text-success" />
        </div>
      </div>
    </div>

    <div className="glass-card p-8" style={{ marginTop: '3.5rem' }}>
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Activity className="text-primary" size={28} /> Oxirgi harakatlar
      </h3>
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center justify-between rounded-xl transition-all hover-translate-x" style={{ padding: '1rem 1.5rem', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)' }}>
            <div className="flex items-center gap-5">
              <div className="bg-primary-10 p-3 rounded-2xl">
                <PlusCircle size={24} className="text-primary" />
              </div>
              <div>
                <div className="font-bold text-xl mb-1 mt-1">Yangi dars qo'shildi</div>
                <div className="text-sm text-text-secondary">Bugun, 14:30 da admin tomonidan tasdiqlandi</div>
              </div>
            </div>
            <button className="btn btn-glass text-primary text-sm shadow-sm" style={{ padding: '0.5rem 1.5rem', borderRadius: '1rem' }}>Batafsil ko'rish</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Admin = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <LayoutDashboard size={22} />, label: 'Dashboard', path: '/admin' },
    { icon: <Newspaper size={22} />, label: 'Yangiliklar', path: '/admin/news' },
    { icon: <Video size={22} />, label: 'Videodarslar', path: '/admin/lessons' },
    { icon: <Users size={22} />, label: 'Foydalanuvchilar', path: '/admin/users' },
    { icon: <Settings size={22} />, label: 'Sozlamalar', path: '/admin/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-text-primary relative overflow-hidden">
      {/* Background Orbs to match frontend */}
      <div className="fixed top-0 left-0 rounded-full -z-10" style={{ width: '60vw', height: '60vw', background: 'var(--primary-glow)', filter: 'blur(150px)', opacity: 0.6 }}></div>
      <div className="fixed bottom-0 right-0 rounded-full -z-10" style={{ width: '50vw', height: '50vw', background: 'rgba(var(--accent-rgb), 0.15)', filter: 'blur(150px)', opacity: 0.6 }}></div>

      {/* Sidebar */}
      <aside className="w-64 glass p-6 flex flex-col fixed h-screen z-20" style={{ borderRight: '1px solid var(--glass-border)' }}>
        <div className="mb-12 px-2 mt-4">
          <h2 className="text-3xl font-bold gradient-text">Admin Panel</h2>
          <p className="text-sm text-text-secondary mt-1">Ekologiya Boshqaruvi</p>
        </div>

        <nav className="flex-grow flex flex-col gap-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl transition-all font-medium ${
                  isActive ? 'bg-primary text-white hover-scale' : 'text-text-secondary hover-translate-x'
                }`
              }
              style={({isActive}) => ({
                padding: '1rem 1.25rem',
                border: isActive ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid var(--glass-border)',
                boxShadow: isActive ? '0 10px 25px -5px var(--primary-glow)' : 'none',
                background: isActive ? 'var(--primary)' : 'rgba(255, 255, 255, 0.02)'
              })}
            >
              {item.icon}
              <span className="text-lg">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button 
          onClick={() => navigate('/')}
          className="mt-auto flex items-center gap-4 text-error transition-all hover-translate-x font-bold rounded-xl"
          style={{ 
            padding: '1.25rem 1.5rem',
            background: 'rgba(239, 68, 68, 0.05)',
            border: '1px solid rgba(239, 68, 68, 0.2)' 
          }}
        >
          <LogOut size={22} />
          <span className="text-lg">Tizimdan chiqish</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 min-h-screen relative z-10 transition-all duration-300">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/news" element={<AdminNews />} />
          <Route path="/lessons" element={<AdminLessons />} />
          <Route path="/users" element={<div className="p-12"><h2 className="text-4xl font-bold gradient-text">Foydalanuvchilar</h2><p className="text-text-secondary mt-4 text-xl">Sahifa tez kunda ishga tushadi...</p></div>} />
          <Route path="/settings" element={<div className="p-12"><h2 className="text-4xl font-bold gradient-text">Sozlamalar</h2><p className="text-text-secondary mt-4 text-xl">Sahifa tez kunda ishga tushadi...</p></div>} />
        </Routes>
      </main>
    </div>
  );
};

export default Admin;
