import React from 'react';
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-zinc-900 text-white py-24 md:py-32 relative overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff 1px, transparent 1px),
              linear-gradient(to bottom, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
      />

      <div className="container mx-auto max-w-[1400px] px-6 md:px-24 relative z-10">
        
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-8 bg-white/30"></span>
            <span className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/60 font-medium">
              {t('contact.label')}
            </span>
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.1]">
            {t('contact.title')} <br/>
            <span className="italic text-white/50">{t('contact.titleItalic')}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Contact Info Cards */}
          <div className="space-y-8">
            {/* Address Card */}
            <div className="group bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-500">
              <div className="mb-6">
                <MapPin className="text-white/60 w-8 h-8 group-hover:text-white transition-colors" strokeWidth={1} />
              </div>
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">{t('contact.address')}</h3>
              <div className="text-xl font-light space-y-1">
                <p>ul. Goste Lazarevica br. 32</p>
                <p>75000 Tuzla, Bosna i Hercegovina</p>
              </div>
            </div>

            {/* Email Card */}
            <a href="mailto:info@tehnoplan.com" className="group block bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-500">
              <div className="flex justify-between items-start mb-6">
                <Mail className="text-white/60 w-8 h-8 group-hover:text-white transition-colors" strokeWidth={1} />
                <ArrowUpRight className="text-white/40 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">{t('contact.email')}</h3>
              <p className="text-xl font-light">info@tehnoplan.com</p>
            </a>

            {/* Phone Card */}
            <a href="tel:+41797091733" className="group block bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-500">
              <div className="flex justify-between items-start mb-6">
                <Phone className="text-white/60 w-8 h-8 group-hover:text-white transition-colors" strokeWidth={1} />
                <ArrowUpRight className="text-white/40 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">{t('contact.phone')}</h3>
              <p className="text-xl font-light">+41 79 709 17 33</p>
            </a>
          </div>

          {/* Right: Google Map */}
          <div className="h-full min-h-[400px] lg:min-h-auto relative group overflow-hidden border border-white/10 bg-[#1a1a1a]">
            {/* Map Placeholder / Iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2871.564770188656!2d18.6677!3d44.5385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475e9d9976377357%3A0x6284d34f0e0e0e0!2sGoste%20Lazarevi%C4%87a%2032%2C%20Tuzla%2075000!5e0!3m2!1sde!2sba!4v1710000000000!5m2!1sde!2sba" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full opacity-60 group-hover:opacity-100 transition-opacity duration-700"
            ></iframe>
            
            {/* Overlay for inactive map state */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none group-hover:bg-transparent transition-colors duration-700" />
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/40" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/40" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/40" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/40" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
// Force update
