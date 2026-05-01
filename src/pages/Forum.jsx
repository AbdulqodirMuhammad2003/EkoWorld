import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { MessageSquare, Calendar, User, Search, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Forum = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('forum_posts')
        .select('*, profiles(full_name)')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching posts:', error);
      } else {
        setPosts(data);
      }
      setLoading(false);
    };

    fetchPosts();
  }, []);

  return (
    <div className="pt-40 pb-20 container">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-bold mb-4 gradient-text">Forum va Blog</h1>
          <p className="text-text-secondary text-xl">Ekologik muammolar va yechimlar haqida fikr almashing</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-lg">
          <Plus size={20} /> Yangi mavzu ochish
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <motion.div 
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-8 rounded-3xl"
                  >
                    <h2 className="text-2xl font-bold mb-4 hover:text-primary cursor-pointer transition-colors">{post.title}</h2>
                    <p className="text-text-secondary mb-6 line-clamp-3">{post.content}</p>
                    <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary border-t border-white/5 pt-6">
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-primary" />
                        <span>{post.profiles?.full_name || 'Nomaʼlum foydalanuvchi'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageSquare size={16} />
                        <span>0 ta izoh</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-20 glass rounded-3xl">
                  <p className="text-xl text-text-secondary">Hozircha mavzular yo'q. Birinchi bo'lib boshlang!</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-8">
          <div className="glass p-6 rounded-2xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Search size={18} className="text-primary" /> Qidiruv
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Mavzularni qidirish..." 
                className="w-full bg-surface-border border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="font-bold mb-4">Mashhur mavzular</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="text-text-secondary hover:text-primary cursor-pointer transition-colors">#chiqindi_saralash</li>
              <li className="text-text-secondary hover:text-primary cursor-pointer transition-colors">#quyosh_panellari</li>
              <li className="text-text-secondary hover:text-primary cursor-pointer transition-colors">#suvni_tejang</li>
              <li className="text-text-secondary hover:text-primary cursor-pointer transition-colors">#global_isish</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forum;
