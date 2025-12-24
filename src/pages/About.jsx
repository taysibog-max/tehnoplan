import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  return (
    <div className="pt-[120px] px-6">
      <h1 className="text-4xl font-bold mb-4">{t('about.title')}</h1>
      <p>{t('about.p1')}</p>
      {/* Content recovered as placeholder */}
    </div>
  );
};

export default About;
