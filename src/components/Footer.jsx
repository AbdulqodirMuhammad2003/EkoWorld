import React from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, Mail, Globe, MessageCircle } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="py-20 glass mt-auto">
      <div className="container">
          <div className="grid grid-cols-1 md-grid-cols-3 gap-16 mb-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <Leaf className="text-primary" size={32} />
                <span className="text-2xl font-bold gradient-text">EcoWorld</span>
              </div>
              <p className="text-text-secondary leading-relaxed">
                Maktab o'quvchilarini ekologik madaniyatga o'rgatish va global muammolarga e'tiborni qaratish platformasi.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-8">Tezkor havolalar</h4>
              <ul className="flex flex-col gap-6 text-text-secondary">
                <li className="hover:text-primary cursor-pointer transition-colors px-1">Biz haqimizda</li>
                <li className="hover:text-primary cursor-pointer transition-colors px-1">Loyihalarimiz</li>
                <li className="hover:text-primary cursor-pointer transition-colors px-1">Bog'lanish</li>
                <li className="hover:text-primary cursor-pointer transition-colors px-1">Maxfiylik siyosati</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-8">Ijtimoiy tarmoqlar</h4>
              <div className="flex gap-6">
                <div className="glass p-4 rounded-xl hover:text-primary cursor-pointer transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"></path></svg>
                </div>
                <div className="glass p-4 rounded-xl hover:text-primary cursor-pointer transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </div>
                <div className="glass p-4 rounded-xl hover:text-primary cursor-pointer transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
              </div>
            </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-text-secondary text-sm">
          {t('footer_text')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
