import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Plus, Trash2, Edit2, X, Save, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image_url: reader.result }));
      setUploading(false);
    };
    reader.onerror = (error) => {
      alert("Rasmni faylga aylantirishda xatolik: " + error.message);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };
  const [formData, setFormData] = useState({
    title: '',
    short_description: '',
    content: '',
    image_url: '',
    category: 'Tadbir'
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) console.error('Error:', error);
    else setNews(data || []);
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editingItem) {
      const { error } = await supabase
        .from('news')
        .update(formData)
        .eq('id', editingItem.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase
        .from('news')
        .insert([formData]);
      if (error) alert(error.message);
    }
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ title: '', short_description: '', content: '', image_url: '', category: 'Tadbir' });
    fetchNews();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Haqiqatan ham o'chirmoqchimisiz?")) {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) alert(error.message);
      else fetchNews();
    }
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      short_description: item.short_description || '',
      content: item.content || '',
      image_url: item.image_url || '',
      category: item.category || 'Tadbir'
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Yangiliklar Boshqaruvi</h2>
        <button 
          onClick={() => { setEditingItem(null); setFormData({ title: '', short_description: '', content: '', image_url: '', category: 'Tadbir' }); setIsModalOpen(true); }}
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
              <th className="px-6 py-4">Sarlavha</th>
              <th className="px-6 py-4">Kategoriya</th>
              <th className="px-6 py-4">Sana</th>
              <th className="px-6 py-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {news.map((item) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <img src={item.image_url} className="w-16 h-10 object-cover rounded-lg" alt="" />
                </td>
                <td className="px-6 py-4 font-medium">{item.title}</td>
                <td className="px-6 py-4">
                  <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">{item.category}</span>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">
                  {new Date(item.created_at).toLocaleDateString()}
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
        {news.length === 0 && !loading && (
          <div className="p-12 text-center text-text-secondary">Ma'lumot topilmadi</div>
        )}
      </div>

      {/* Modal */}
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
                <h3 className="text-2xl font-bold">{editingItem ? 'Yangilikni Tahrirlash' : 'Yangi Yangilik Qo\'shish'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-text-secondary"><X size={24} /></button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Sarlavha</label>
                    <input 
                      required
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-text-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Kategoriya</label>
                    <select 
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-text-primary"
                    >
                      <option value="Tadbir" className="bg-background">Tadbir</option>
                      <option value="Dars" className="bg-background">Dars</option>
                      <option value="Yutuq" className="bg-background">Yutuq</option>
                      <option value="Umumiy" className="bg-background">Umumiy</option>
                    </select>
                  </div>
                  
                  <div className="space-y-3 col-span-1 md:col-span-2">
                    <label className="text-sm font-medium text-text-secondary">Rasm yuklash yoki URL manzilni kiritish</label>
                    <div className="flex flex-col gap-4">
                       {/* Upload Area */}
                       <label className="relative flex flex-col items-center justify-center w-full min-h-[140px] rounded-2xl border-2 border-dashed transition-all group overflow-hidden cursor-pointer" style={{ borderColor: 'rgba(16, 185, 129, 0.4)', background: 'rgba(16, 185, 129, 0.05)' }}>
                         {uploading ? (
                           <div className="flex flex-col items-center gap-2 text-primary">
                             <div className="animate-spin text-3xl">⏳</div>
                             <span className="font-medium">Yuklanmoqda...</span>
                           </div>
                         ) : formData.image_url && formData.image_url.startsWith('data:image') ? (
                           <>
                             <img src={formData.image_url} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity" />
                             <div className="relative z-10 flex items-center gap-2 bg-black/50 px-4 py-2 rounded-xl text-white font-medium">Boshqa rasm yuklash</div>
                           </>
                         ) : (
                           <div className="flex flex-col items-center gap-3 text-primary transition-transform group-hover:scale-105">
                             <div className="p-4 rounded-full" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
                               <ImageIcon size={32} />
                             </div>
                             <span className="font-bold text-lg">Rasmni bu yerga tashlang yoki tanlang</span>
                           </div>
                         )}
                         <input type="file" accept="image/*" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" disabled={uploading} />
                       </label>
                       
                       <div className="flex items-center gap-4">
                         <div className="h-[1px] flex-1 bg-white/10"></div>
                         <span className="text-xs text-text-secondary font-bold uppercase tracking-widest">yoki</span>
                         <div className="h-[1px] flex-1 bg-white/10"></div>
                       </div>
                       
                       {/* URL input */}
                       <input 
                         required={!formData.image_url}
                         value={formData.image_url}
                         onChange={e => setFormData({...formData, image_url: e.target.value})}
                         placeholder="📎 Rasmning internetdagi URL manzilini tayyor ko'chiring..."
                         type="text" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-sm text-text-primary"
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Qisqa tavsif (Anons)</label>
                  <textarea 
                    required
                    value={formData.short_description}
                    onChange={e => setFormData({...formData, short_description: e.target.value})}
                    rows="2"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-text-primary"
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">To'liq matn</label>
                  <textarea 
                    value={formData.content}
                    onChange={e => setFormData({...formData, content: e.target.value})}
                    rows="5"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-text-primary"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white text-xl transition-all shadow-lg hover:scale-[1.02]"
                  style={{ background: '#1d4ed8', border: 'none', boxShadow: '0 8px 25px -8px rgba(29, 78, 216, 0.6)' }}
                >
                  <Save size={24} /> Qabul qilish
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminNews;
