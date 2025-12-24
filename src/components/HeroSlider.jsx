import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const HeroSlider = () => {
  const { t } = useLanguage();
  return (
    <div className="h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">TEHNOPLAN</h1>
        <p className="text-xl opacity-70">{t('hero.slide1.desc')}</p>
      </div>
    </div>
  );
};

export default HeroSlider;
