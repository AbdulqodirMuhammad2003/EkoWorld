import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Trophy, Medal, Award, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Leadership = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('points', { ascending: false })
        .limit(10);

      if (error) {
        console.error('Error fetching leaders:', error);
      } else {
        setLeaders(data);
      }
      setLoading(false);
    };

    fetchLeaders();
  }, []);

  return (
    <div className="pt-40 pb-20 container">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 gradient-text">Liderlik Reytingi</h1>
        <p className="text-text-secondary text-xl">Platformamizning eng faol tabiat qahramonlari</p>
      </div>

      <div className="max-w-4xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {leaders.length > 0 ? (
              leaders.map((leader, index) => (
                <motion.div 
                  key={leader.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card p-6 rounded-2xl flex items-center justify-between ${index === 0 ? 'border-primary shadow-2xl shadow-primary/20' : ''}`}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 flex items-center justify-center font-bold text-2xl">
                      {index === 0 ? <Trophy className="text-warning" size={32} /> : 
                       index === 1 ? <Medal className="text-slate-300" size={32} /> :
                       index === 2 ? <Award className="text-orange-400" size={32} /> : 
                       index + 1}
                    </div>
                    <div className="w-14 h-14 rounded-full bg-surface-border flex items-center justify-center overflow-hidden">
                      {leader.avatar_url ? <img src={leader.avatar_url} alt={leader.full_name} className="w-full h-full object-cover" /> : <User size={28} className="text-text-secondary" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{leader.full_name || 'Ismsiz Qahramon'}</h3>
                      <p className="text-sm text-text-secondary">A'zo bo'ldi: {new Date(leader.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">{leader.points.toLocaleString()}</div>
                    <div className="text-sm text-text-secondary">ball</div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 glass rounded-3xl">
                <p className="text-xl text-text-secondary">Hozircha malumot yo'q. Birinchi bo'lib reytingga kiring!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leadership;
