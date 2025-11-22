import React, { useState, useEffect } from 'react';
import { AppState, Language, TranslationKey } from './types';
import { TRANSLATIONS } from './constants';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { Questionnaire } from './components/Questionnaire';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppState['view']>('home');
  const [lang, setLang] = useState<Language>(Language.EN);

  // Translation Helper
  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[lang][key] || key;
  };

  const toggleLang = () => {
    setLang(prev => prev === Language.EN ? Language.ZH : Language.EN);
  };

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen flex flex-col bg-secondary-50 font-sans selection:bg-brand-200 selection:text-brand-900">
      
      <Navbar 
        currentView={view} 
        lang={lang} 
        onNavigate={setView} 
        onToggleLang={toggleLang} 
        t={t} 
      />

      <main className="flex-grow">
        {view === 'home' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <Hero t={t} onCtaClick={() => setView('quiz')} />
            
            {/* Featured Categories Teaser for Home */}
            <section className="py-24 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-brand-600 font-medium tracking-widest text-sm uppercase mb-2 block">Collections</span>
                <h2 className="font-serif text-4xl text-stone-900">{t('shop_title')}</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {['Skincare', 'Makeup', 'Fragrance'].map((cat, idx) => (
                  <div 
                    key={cat} 
                    className="group relative h-96 rounded-lg overflow-hidden cursor-pointer"
                    onClick={() => setView('shop')}
                  >
                     <img 
                        src={`https://picsum.photos/600/800?random=${idx + 10}`} 
                        alt={cat} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                     <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-white font-serif text-3xl tracking-wide">{cat}</h3>
                     </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'shop' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <ProductList t={t} />
          </div>
        )}

        {view === 'quiz' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <div className="bg-brand-50/50 py-12 text-center">
               <h1 className="font-serif text-4xl text-stone-900 mb-4">{t('quiz_title')}</h1>
               <p className="text-stone-600 max-w-2xl mx-auto px-4">{t('quiz_intro')}</p>
            </div>
            <Questionnaire t={t} lang={lang} />
          </div>
        )}
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-white text-xl mb-4">Lumina Gaze</h3>
            <p className="text-sm max-w-xs leading-relaxed">
              Redefining beauty through science and nature. Our commitment to sustainable luxury ensures you look good and feel good.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setView('shop')} className="hover:text-white transition">Shop</button></li>
              <li><button onClick={() => setView('quiz')} className="hover:text-white transition">Consultation</button></li>
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Instagram className="w-5 h-5 hover:text-white cursor-pointer transition" />
              <Facebook className="w-5 h-5 hover:text-white cursor-pointer transition" />
              <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition" />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-stone-800 text-xs text-center">
          &copy; 2024 Lumina Gaze Cosmetics. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;