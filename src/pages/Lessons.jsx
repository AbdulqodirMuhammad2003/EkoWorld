import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Tag, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';

const DEFAULT_LESSONS = [
  {
    title: "Railway Adventure",
    description: "Geezer Rat bilan birga poyezdda sayohat qiling. Nima uchun poyezd mashinadan ko'ra yaxshiroq ekanligini bilib oling!",
    topic: "Barqaror sayohat",
    video_url: "https://earthcubs.com/resources/videos/railway-adventure/",
    thumbnail: "/toy_train.png",
    duration: "4:15"
  },
  {
    title: "A Potato's Dream",
    description: "Heffa Sigir bilan oziq-ovqatning fermadan dasturxongacha bo'lgan yo'lini kashf qiling.",
    topic: "Fermadan dasturxongacha",
    video_url: "https://earthcubs.com/resources/videos/a-potatos-dream/",
    thumbnail: "/farm_cow.png",
    duration: "3:45"
  },
  {
    title: "Return of the Bottle",
    description: "Edna Burgut bilan qayta ishlashning ahamiyati haqida qiziqarli hikoya.",
    topic: "Qayta ishlash",
    video_url: "https://earthcubs.com/resources/videos/return-of-the-bottle/",
    thumbnail: "/recycle_eagle.png",
    duration: "5:20"
  }
];

const Lessons = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessons = async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        setLessons(DEFAULT_LESSONS);
      } else {
        const mappedData = data.map(l => {
          if (l.thumbnail && l.thumbnail.includes('images.ctfassets.net')) {
            if (l.title.includes('Railway')) return { ...l, thumbnail: "/toy_train.png" };
            if (l.title.includes('Potato')) return { ...l, thumbnail: "/farm_cow.png" };
            if (l.title.includes('Bottle')) return { ...l, thumbnail: "/recycle_eagle.png" };
          }
          return l;
        });
        setLessons(mappedData);
      }
      setLoading(false);
    };

    fetchLessons();
  }, []);

  return (
    <div className="pt-40 pb-20 container">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 gradient-text">Videodarslar</h1>
        <p className="text-text-secondary text-xl max-w-2xl mx-auto">
          Ekologiya va tabiatni asrash haqida qiziqarli videodarslar orqali bilimingizni oshiring.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8">
          {lessons.map((lesson, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full"
              onClick={() => window.open(lesson.video_url, '_blank')}
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={lesson.thumbnail} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover-scale" 
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-primary text-white p-4 rounded-full shadow-lg">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 glass px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                  <Clock size={12} /> {lesson.duration}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-primary-10 text-primary text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Tag size={12} /> {lesson.topic}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 transition-colors group-hover:text-primary">{lesson.title}</h3>
                <p className="text-text-secondary text-sm mb-6 flex-grow line-clamp-3">
                  {lesson.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <span className="text-primary font-bold text-sm flex items-center gap-2">
                    Tomosha qilish <ExternalLink size={14} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Lessons;
