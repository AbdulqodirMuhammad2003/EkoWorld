import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Plus, Trash2, Edit2, X, Save, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminLessons = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    topic: '',
    video_url: '',
    thumbnail: '',
    duration: ''
  });

  useEffect(() => {
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) console.error('Error:', error);
    else setLessons(data || []);
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editingItem) {
      const { error } = await supabase
        .from('lessons')
        .update(formData)
        .eq('id', editingItem.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase
        .from('lessons')
        .insert([formData]);
      if (error) alert(error.message);
    }
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ title: '', description: '', topic: '', video_url: '', thumbnail: '', duration: '' });
    fetchLessons();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Haqiqatan ham o'chirmoqchimisiz?")) {
      const { error } = await supabase.from('lessons').delete().eq('id', id);
      if (error) alert(error.message);
      else fetchLessons();
    }
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description || '',
      topic: item.topic || '',
      video_url: item.video_url || '',
      thumbnail: item.thumbnail || '',
      duration: item.duration || ''
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Videodarslar Boshqaruvi</h2>
        <button 
          onClick={() => { setEditingItem(null); setFormData({ title: '', description: '', topic: '', video_url: '', thumbnail: '', duration: '' }); setIsModalOpen(true); }}
          className="btn btn-primary px-6 py-3 flex items-center gap-2"
        >
          <Plus size={20} /> Yangi Qo'shish
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-text-secondary text-sm font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Rasm</th>
              <th className="px-6 py-4">Mavzu</th>
              <th className="px-6 py-4">Kategoriya</th>
              <th className="px-6 py-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {lessons.map((item) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <img src={item.thumbnail} className="w-16 h-10 object-cover rounded-lg" alt="" />
                </td>
                <td className="px-6 py-4 font-medium">{item.title}</td>
                <td className="px-6 py-4">
                  <span className="bg-accent/10 text-accent text-xs font-bold px-2 py-1 rounded-full">{item.topic}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => openEditModal(item)} className="p-2 hover:text-accent transition-colors"><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 hover:text-error transition-colors"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {lessons.length === 0 && !loading && (
          <div className="p-12 text-center text-text-secondary">Ma'lumot topilmadi</div>
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative glass-card p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">{editingItem ? 'Darsni Tahrirlash' : 'Yangi Dars Qo\'shish'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-text-secondary"><X size={24} /></button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Dars sarlavhasi</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Mavzu/Kategoriya</label>
                    <input 
                      required
                      value={formData.topic}
                      onChange={e => setFormData({...formData, topic: e.target.value})}
                      type="text" 
                      placeholder="Masalan: Okean, Tabiat..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Davomiyligi</label>
                    <input 
                      required
                      value={formData.duration}
                      onChange={e => setFormData({...formData, duration: e.target.value})}
                      type="text" 
                      placeholder="Masalan: 4:15"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Video URL</label>
                    <input 
                      required
                      value={formData.video_url}
                      onChange={e => setFormData({...formData, video_url: e.target.value})}
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Thumbnail (Rasm) URL</label>
                    <input 
                      required
                      value={formData.thumbnail}
                      onChange={e => setFormData({...formData, thumbnail: e.target.value})}
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Dars tavsifi</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    rows="4"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold">
                  <Save size={20} /> Saqlash
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminLessons;
