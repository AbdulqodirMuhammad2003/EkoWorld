import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';

const NewsStyles = () => (
  <style>{`
    .news-container { display: flex; flex-direction: column; gap: 2rem; }
    .news-card { display: flex; flex-direction: column; overflow: hidden; background: var(--glass-bg); backdrop-filter: blur(8px); border: 1px solid var(--glass-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); transition: transform 0.3s ease, border-color 0.3s ease; }
    .news-card:hover { transform: translateY(-4px); border-color: rgba(var(--primary-rgb), 0.3); }
    
    .news-image-wrapper { width: 100%; position: relative; overflow: hidden; }
    .news-image-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; }
    .news-card:hover .news-image-wrapper img { transform: scale(1.05); }
    
    .featured-news-card .news-image-wrapper { aspect-ratio: 16/9; }
    .normal-news-card .news-image-wrapper { aspect-ratio: 16/10; }
    
    .news-content { padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1; }
    .news-title { font-weight: 700; margin-bottom: 1rem; transition: color 0.3s; color: var(--text-primary); }
    .news-card:hover .news-title { color: var(--primary); }
    
    .featured-news-card .news-title { font-size: 1.5rem; }
    .normal-news-card .news-title { font-size: 1.25rem; }
    
    .arrow-icon { transition: transform 0.3s ease; }
    .news-card:hover .arrow-icon { transform: translateX(8px); }
    
    @media (min-width: 768px) {
      .featured-news-card { flex-direction: row; min-height: 480px; }
      .featured-news-card .news-image-wrapper { width: 60%; aspect-ratio: auto; flex-shrink: 0; }
      .featured-news-card .news-image-wrapper img { position: absolute; top: 0; left: 0; }
      .featured-news-card .news-content { width: 40%; padding: 3.5rem; justify-content: center; }
      
      .normal-news-card { flex-direction: row; align-items: stretch; min-height: 220px; }
      .normal-news-card .news-image-wrapper { width: 340px; aspect-ratio: auto; flex-shrink: 0; }
      .normal-news-card .news-image-wrapper img { position: absolute; top: 0; left: 0; }
      .normal-news-card .news-content { padding: 2.5rem; justify-content: center; }
      
      .featured-news-card .news-title { font-size: 2.5rem; line-height: 1.2; }
      .normal-news-card .news-title { font-size: 1.5rem; }
    }
  `}</style>
);

const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        console.error('Error fetching news:', error);
        // Mock data for demonstration if DB is empty/error
        setNewsList([
          {
            id: 1,
            title: "Maktabimizda 'Yashil Makon' loyihasi start oldi o'n mingdan ziyod ko'chatlar ekiladi",
            short_description: "Prezidentimiz tashabbusi bilan boshlangan 'Yashil Makon' umummilliy loyihasi doirasida shahrimiz maktablarida jumladan o'zimizning bog'ga ham 100 dan ortiq manzarali eman, chinor daraxtlari ekildi va doimiy parvarishga olindi.",
            image_url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
            category: "Asosiy voqea",
            author: "A. Karimov",
            created_at: new Date().toISOString()
          },
          {
            id: 2,
            title: "Chiqindilarni saralash bo'yicha maxsus master-klass jarayoni",
            short_description: "O'quvchilar chiqindilarni plastik, qog'oz va shishaga ajratishning ahamiyati haqida qiziqarli amaliy mashg'ulotda qatnashdilar. Mutaxassislar orqali qayta ishlash sirlari muhokama qilindi.",
            image_url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800",
            category: "Dars amaliyoti",
            author: "M. Olimova",
            created_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: 3,
            title: "Eng yaxshi eko-poster tanlovi g'oliblari xalqqa e'lon qilindi",
            short_description: "Maktabimizda o'tkazilgan 'Tabiatni asraylik' mavzusidagi umumiy rasm va posterlar tanlovi g'oliblari aniqlandi. Ular jamoaviy faxriy yorliq va esdalik sovg'alar bilan taqdirlandi.",
            image_url: "https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?auto=format&fit=crop&q=80&w=800",
            category: "Yutuq & Tanlov",
            author: "S. Rahmonov",
            created_at: new Date(Date.now() - 172800000).toISOString()
          }
        ]);
      } else {
        setNewsList(data);
      }
      setLoading(false);
    };

    fetchNews();
  }, []);

  return (
    <>
      <NewsStyles />
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
        <div className="mb-12 border-b border-white/5 pb-8">
          <h1 className="text-5xl font-bold mb-4 gradient-text">So'nggi Yangiliklar</h1>
          <p className="text-text-secondary text-xl max-w-2xl">
            Tizimimizdagi eng asosiy tabiat va ta'lim siyosati haqidagi yangiliklar bilan muntazam tanishib boring.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center" style={{ padding: '5rem 0' }}>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="news-container">
            {newsList.map((news, index) => {
              const isFeatured = index === 0;
              
              return (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className={`news-card ${isFeatured ? 'featured-news-card' : 'normal-news-card'}`}
                  onClick={() => window.open('#', '_self')}
                >
                  <div className="news-image-wrapper">
                    <img 
                      src={news.image_url} 
                      alt={news.title} 
                    />
                    <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full text-xs font-bold text-primary border-primary/20 shadow-lg flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                      {news.category}
                    </div>
                  </div>
                  
                  <div className="news-content">
                    <div className="flex items-center gap-4 mb-4 text-sm text-text-secondary font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} /> {new Date(news.created_at).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 pl-4" style={{ borderLeft: '1px solid var(--glass-border)' }}>
                        <User size={16} /> {news.author}
                      </div>
                    </div>
                    
                    <h3 className="news-title">
                      {news.title}
                    </h3>
                    
                    <p className={`text-text-secondary mb-6 line-clamp-3 ${isFeatured ? 'text-lg' : ''}`}>
                      {news.short_description}
                    </p>
                    
                    <div className="mt-auto pt-4 flex items-center justify-between text-primary font-bold" style={{ borderTop: '1px solid var(--glass-border)' }}>
                      <span>Maqolani o'qish</span>
                      <ArrowRight size={22} className="arrow-icon" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default News;
