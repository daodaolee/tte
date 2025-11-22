import React from 'react';
import { FadeInImage } from './FadeInImage';
import { TranslationKey } from '../types';

interface HeroProps {
  t: (key: TranslationKey) => string;
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ t, onCtaClick }) => {
  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      <div className="absolute inset-0">
        <FadeInImage
          src="https://picsum.photos/1920/1080?random=hero"
          alt="Hero Lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
        <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 drop-shadow-lg animate-[fadeIn_1s_ease-out]">
          {t('hero_title')}
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-10 font-light tracking-wide drop-shadow-md animate-[fadeIn_1.5s_ease-out]">
          {t('hero_subtitle')}
        </p>
        <button
          onClick={onCtaClick}
          className="bg-white text-stone-900 hover:bg-brand-50 hover:text-brand-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl animate-[fadeIn_2s_ease-out]"
        >
          {t('hero_cta')}
        </button>
      </div>
    </div>
  );
};