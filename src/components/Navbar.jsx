import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { Globe, Menu, X, Sun, Moon } from 'lucide-react';
import logo from '../assets/logo.png';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { path: '/games', label: "O'yinlar" },
    { path: '/lessons', label: t('lessons') },
    { path: '/news', label: 'Yangiliklar' },
    { path: '/resources', label: t('resources') },
    { path: '/forum', label: t('forum') },
    { path: '/leadership', label: t('leadership') },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}
      style={{ left: 0 }}
    >
      <div className="container flex items-center justify-between">
        
        {/* Chap qism: Logo */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
          <NavLink to="/" className="flex items-center gap-2 group">
            <img src={logo} alt="EcoWorld" className="w-10 h-10 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-2xl font-bold gradient-text">EcoWorld</span>
          </NavLink>
        </div>

        {/* O'rta qism: Menu */}
        <div className="hidden md-flex items-center gap-6 whitespace-nowrap" style={{ flex: 1, justifyContent: 'center' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-text-secondary'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
          
        {/* O'ng qism: Theme va Til */}
        <div className="hidden md-flex items-center gap-4" style={{ flex: 1, justifyContent: 'flex-end' }}>
          <button onClick={toggleTheme} className="text-text-primary hover:text-primary transition-colors">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <Globe size={18} className="text-primary" />
              <select 
                onChange={(e) => changeLanguage(e.target.value)} 
                value={i18n.language}
                className="bg-transparent text-sm border-none outline-none cursor-pointer focus:ring-0 text-text-primary"
              >
                <option value="uz" className="bg-background">UZ</option>
                <option value="ru" className="bg-background">RU</option>
                <option value="en" className="bg-background">EN</option>
              </select>
            </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md-hidden items-center" style={{ flex: 1, justifyContent: 'flex-end' }}>
          <button className="text-text-primary" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background backdrop-blur-xl flex flex-col items-center justify-center gap-8">
          <button className="absolute top-5 right-5 text-text-secondary" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={32} />
          </button>
          
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className="text-2xl font-bold hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="flex gap-4 mt-8">
            <button onClick={() => changeLanguage('uz')} className={`btn ${i18n.language === 'uz' ? 'btn-primary' : 'btn-glass'}`}>UZ</button>
            <button onClick={() => changeLanguage('ru')} className={`btn ${i18n.language === 'ru' ? 'btn-primary' : 'btn-glass'}`}>RU</button>
            <button onClick={() => changeLanguage('en')} className={`btn ${i18n.language === 'en' ? 'btn-primary' : 'btn-glass'}`}>EN</button>
          </div>

          <button onClick={toggleTheme} className="mt-8 flex items-center justify-center gap-2 text-text-primary bg-surface-border px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
            {theme === 'light' ? <><Moon size={20} /> Qorong'i rejim</> : <><Sun size={20} /> Yorug' rejim</>}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
