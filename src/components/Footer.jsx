import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="container mx-auto">
        <p className="text-center text-sm opacity-50">{t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
