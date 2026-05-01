import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Star, Download, ExternalLink } from 'lucide-react';

const games = [
  {
    title: "Global Warming Challenge",
    description: "Wilfred Morj bilan birga muzliklarni saqlab qolish uchun kurashing. Tashqi muhit haroratini qanday tushirishni bilib oling!",
    type: "Interaktiv hikoya",
    difficulty: "Oson",
    thumbnail: "file:///C:/Users/Levovo/.gemini/antigravity/brain/8dd73d13-a949-4d64-94b0-031ac8a4a9fa/game_walrus_ice_1777609941343.png",
    link: "https://earthcubs.com/resources/videos/pet-ice-cube/"
  },
  {
    title: "Recycle Runner",
    description: "Edna Burgutga yordam bering! Chiqindilarni to'g'ri saralang va tabiatni tozalang.",
    type: "Darslik o'yin",
    difficulty: "O'rta",
    thumbnail: "file:///C:/Users/Levovo/.gemini/antigravity/brain/8dd73d13-a949-4d64-94b0-031ac8a4a9fa/recycle_eagle_1777608764540.png",
    link: "https://earthcubs.com/resources/videos/return-of-the-bottle/"
  },
  {
    title: "Sea Life Discovery",
    description: "Shane Akula bilan okean tubini o'rganing va dengiz hayvonlarini xavfdan qutqaring.",
    type: "Kashfiyot",
    difficulty: "Oson",
    thumbnail: "file:///C:/Users/Levovo/.gemini/antigravity/brain/8dd73d13-a949-4d64-94b0-031ac8a4a9fa/game_shark_ocean_1777610018471.png",
    link: "https://earthcubs.com/resources/videos/deep-sea-disco/"
  },
  {
    title: "Eco Sort",
    description: "Chiqindilarni to'g'ri idishlarga ajratish orqali tabiatni tozalashga qo'shiling.",
    type: "Darslik o'yin",
    difficulty: "Oson",
    thumbnail: "file:///C:/Users/Levovo/.gemini/antigravity/brain/8dd73d13-a949-4d64-94b0-031ac8a4a9fa/farm_cow_1777608747685.png",
    link: "https://earthcubs.com/resources/videos/pet-ice-cube/"
  },
  {
    title: "Forest Guardian",
    description: "O'rmonni tiklang, daraxtlarni ekib, hayvonlarni yong'indan qutqaring.",
    type: "Sarguzasht",
    difficulty: "Qiyin",
    thumbnail: "file:///C:/Users/Levovo/.gemini/antigravity/brain/8dd73d13-a949-4d64-94b0-031ac8a4a9fa/toy_train_1777608548965.png",
    link: "https://earthcubs.com/resources/videos/return-of-the-bottle/"
  }
];

const Games = () => {
  return (
    <div className="pt-40 pb-20 container">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 gradient-text">Ekologik O'yinlar</h1>
        <p className="text-text-secondary text-xl max-w-2xl mx-auto">
          Tabiatni asrashni qiziqarli o'yinlar va interaktiv hikoyalar orqali o'rganing.
        </p>
      </div>

      <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8 mb-16">
        {games.map((game, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={game.thumbnail} 
                alt={game.title} 
                className="w-full h-full object-cover transition-transform duration-700" 
                style={{ transform: 'scale(1)' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs font-bold text-primary border-primary/20">
                {game.type}
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-1 mb-4 text-warning" style={{ color: 'var(--warning)' }}>
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{game.title}</h3>
              <p className="text-text-secondary mb-8 flex-grow">
                {game.description}
              </p>
              <button 
                onClick={() => window.open(game.link, '_blank')}
                className="btn btn-primary w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
              >
                O'ynashni boshlash <ExternalLink size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* App Promotion */}
      <div className="glass-card p-12 rounded-3xl flex flex-col md-flex-row items-center gap-12 bg-accent-10" style={{ backgroundColor: 'rgba(var(--accent-rgb), 0.05)' }}>
        <div className="flex-grow" style={{ flex: 1 }}>
          <h2 className="text-4xl font-bold mb-6"> Earth Cubs Ilovasini Yuklab Oling!</h2>
          <p className="text-xl text-text-secondary mb-8 leading-relaxed">
            Yuzlab qiziqarli o'yinlar, topshiriqlar va tabiatni asrash bo'yicha interaktiv darsliklar endi mobil qurilmangizda.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-3 bg-black">
              <Download size={24} /> App Store
            </button>
            <button className="btn btn-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-3 bg-black">
              <Download size={24} /> Google Play
            </button>
          </div>
        </div>
        <div className="md-hidden md-flex justify-center" style={{ width: '33%' }}>
          <div className="w-48 h-48 bg-primary-10 rounded-3xl flex items-center justify-center animate-float">
            <Gamepad2 size={80} className="text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games;
