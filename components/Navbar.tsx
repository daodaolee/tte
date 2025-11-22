import React from 'react';
import { Language, AppState, TranslationKey } from '../types';
import { ShoppingBag, Menu, Sparkles, Search } from 'lucide-react';

interface NavbarProps {
  currentView: AppState['view'];
  lang: Language;
  onNavigate: (view: AppState['view']) => void;
  onToggleLang: () => void;
  t: (key: TranslationKey) => string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, lang, onNavigate, onToggleLang, t }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems: { id: AppState['view']; label: string }[] = [
    { id: 'home', label: t('nav_home') },
    { id: 'shop', label: t('nav_shop') },
    { id: 'quiz', label: t('nav_quiz') },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2" 
            onClick={() => onNavigate('home')}
          >
            <Sparkles className="h-6 w-6 text-brand-600" />
            <span className="font-serif text-2xl font-semibold text-stone-900 tracking-tight">
              Lumina Gaze
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  currentView === item.id ? 'text-brand-600' : 'text-stone-600 hover:text-brand-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={onToggleLang}
              className="text-xs font-semibold border border-stone-200 rounded px-2 py-1 hover:bg-stone-50 text-stone-600 uppercase tracking-wider"
            >
              {lang}
            </button>
            <button className="p-2 text-stone-600 hover:text-brand-600 transition">
              <ShoppingBag className="h-5 w-5" />
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-stone-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-100 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                  currentView === item.id 
                    ? 'bg-brand-50 text-brand-700' 
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};