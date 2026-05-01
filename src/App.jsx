import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Leadership from './pages/Leadership';
import Forum from './pages/Forum';
import Games from './pages/Games';
import Lessons from './pages/Lessons';
import News from './pages/News';
import Admin from './pages/Admin';

// Simple placeholders for remaining pages
const Resources = () => <div className="py-32 container text-center"><h2 className="text-4xl font-bold">Resurslar bo'limi</h2><p className="text-text-secondary mt-4">Tez kunda...</p></div>;

function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminPage && <Navbar />}
      <main className={isAdminPage ? '' : 'pt-24'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/news" element={<News />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </main>
      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;
