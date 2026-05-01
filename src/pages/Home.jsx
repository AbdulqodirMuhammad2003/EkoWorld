import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Play, ArrowRight, Gamepad2, Video, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';
import banner from '../assets/banner.png';

const Home = () => {
  const { t } = useTranslation();

  const features = [
    { 
      icon: <Gamepad2 className="text-primary" size={32} />, 
      title: t('games'), 
      desc: "Chiqindilarni saralash va tabiatni asrash o'yinlari.",
      link: "/games"
    },
    { 
      icon: <Video className="text-accent" size={32} />, 
      title: t('lessons'), 
      desc: "Rus va ingliz tillarida interaktiv videodarslar.",
      link: "/lessons"
    },
    { 
      icon: <FileText className="text-success" size={32} />, 
      title: t('resources'), 
      desc: "O'qituvchilar va o'quvchilar uchun foydali materiallar.",
      link: "/resources"
    }
  ];

  const [stats, setStats] = React.useState({ students: 0, points: 0 });

  React.useEffect(() => {
    const fetchStats = async () => {
      const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      const { data } = await supabase.from('profiles').select('points');
      
      const totalPoints = data?.reduce((acc, curr) => acc + (curr.points || 0), 0) || 0;
      setStats({ students: count || 0, points: totalPoints });
    };

    fetchStats();
  }, []);

  return (
    <div className="flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={banner} alt="Banner" className="w-full h-full object-cover brightness-50" />
          <div className="absolute inset-0 bg-gradient-to-b" style={{ background: 'linear-gradient(to bottom, transparent, var(--background))' }}></div>
        </div>

        <div className="container relative z-10 text-center pt-24">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-bold mb-4"
          >
            {t('hero_title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl text-text-secondary mb-12 max-w-3xl mx-auto"
            style={{ margin: '0 auto 3rem' }}
          >
            {t('slogan')}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center gap-6"
          >
            <NavLink to="/games" className="btn btn-primary px-8 py-3 rounded-2xl">
              {t('start_playing')} <ArrowRight size={20} />
            </NavLink>
            <NavLink to="/lessons" className="btn btn-glass px-8 py-3 rounded-2xl">
              {t('watch_lessons')} <Play size={20} />
            </NavLink>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section container">
        <div className="grid grid-cols-1 md-grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 flex flex-col items-center text-center cursor-pointer"
              onClick={() => window.location.href = feature.link}
            >
              <div className="mb-6 bg-primary-10 p-6 rounded-full transition-colors" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-text-secondary mb-8">{feature.desc}</p>
              <NavLink to={feature.link} className="text-primary font-bold flex items-center gap-2 hover-translate-x transition-all">
                Batafsil <ArrowRight size={16} />
              </NavLink>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section container">
        <div className="glass p-12 rounded-3xl text-center">
          <h2 className="text-4xl font-bold mb-16">Bizning natijalarimiz</h2>
          <div className="grid grid-cols-1 md-grid-cols-3 gap-12">
            <div>
              <div className="text-6xl font-bold text-primary mb-2">{stats.students || '0'}</div>
              <div className="text-text-secondary font-medium">Faol o'quvchilar</div>
            </div>
            <div>
              <div className="text-6xl font-bold text-accent mb-2">12</div>
              <div className="text-text-secondary font-medium">Eko-proyektlar</div>
            </div>
            <div>
              <div className="text-6xl font-bold text-success mb-2">{stats.points.toLocaleString()}</div>
              <div className="text-text-secondary font-medium">To'plangan ballar</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
