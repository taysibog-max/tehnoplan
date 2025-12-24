import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  // Pages where header should be transparent (with white text initially)
  // Usually Home and About (since About has dark hero)
  // Gallery pages also start with dark hero, so they should be transparent + white text initially
  const isTransparentPage = location.pathname === '/' || location.pathname === '/about' || location.pathname.startsWith('/gallery/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash === '#contact') {
      const element = document.getElementById('contact');
      if (element) {
        setTimeout(() => {
           element.scrollIntoView({ behavior: 'smooth' });
        }, 100); // Kratka odgoda da se osigura renderiranje
      }
    }
  }, [location]);

  // Logic for header appearance:
  // - Scrolled OR Mobile Menu Open -> White BG, Black Text (Always)
  // - Not Scrolled AND NOT Transparent Page (e.g. Team) -> Transparent BG, Black Text (to see it on white bg)
  // - Not Scrolled AND Transparent Page (Home/About) -> Transparent BG, White Text
  
  const isDarkText = isScrolled || isMobileMenuOpen || !isTransparentPage;

  const navLinks = [
    { name: t('nav.about'), to: '/about' },
    { name: t('nav.team'), to: '/team' },
    { name: t('nav.projects'), to: '/references' },
    { 
      name: t('nav.gallery'), 
      to: '#', 
      hasDropdown: true,
      dropdownItems: [
        { name: t('nav.galleryItems.models3d'), to: '/gallery/3d' },
        { name: t('nav.galleryItems.formwork'), to: '/gallery/formwork' },
        { name: t('nav.galleryItems.reinforcement'), to: '/gallery/reinforcement' }
      ]
    },
    { 
      name: t('nav.contact'), 
      to: '/#contact',
      onClick: (e) => {
        // Ako smo na home pageu, samo skrolaj
        if (location.pathname === '/') {
          e.preventDefault();
          const element = document.getElementById('contact');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
        // Ako nismo, Link će nas odvesti na '/' s hash-om '#contact', 
        // a useEffect ispod će se pobrinuti za skrolanje
      }
    },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || isMobileMenuOpen 
            ? 'bg-[#111]/95 backdrop-blur-md border-b border-white/10 h-[80px]' 
            : 'bg-transparent border-b border-transparent h-[90px]'
        } flex items-center`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className={`text-2xl font-bold tracking-widest uppercase transition-colors duration-300 ${
            (isScrolled || isMobileMenuOpen) ? 'text-white' : (isTransparentPage ? 'text-white' : 'text-black')
          }`}>
            Tehnoplan
          </Link>

          {/* Desktop Navigation & Language Switcher */}
          <div className="hidden md:flex items-center space-x-12">
            <nav className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group h-full flex items-center">
                  <Link 
                    to={link.to}
                    onClick={link.onClick}
                    className={`text-xs font-medium tracking-[0.15em] transition-colors duration-300 flex items-center gap-1 ${
                      (isScrolled || isMobileMenuOpen) 
                        ? 'text-white hover:text-white/70' 
                        : (isTransparentPage ? 'text-white hover:text-white/70' : 'text-black hover:text-gray-600')
                    }`}
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={14} className="ml-1" />}
                  </Link>
                  
                  <span className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-300 ease-out group-hover:w-full ${
                    (isScrolled || isMobileMenuOpen) ? 'bg-white' : (isTransparentPage ? 'bg-white' : 'bg-black')
                  }`}></span>

                  {link.hasDropdown && (
                    <div className="absolute top-full left-0 pt-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <div className={`shadow-xl border w-56 py-2 ${location.pathname.startsWith('/gallery/') ? 'bg-[#111] border-white/10' : 'bg-white border-gray-100'}`}>
                        {link.dropdownItems.map((item) => (
                          <Link 
                            key={item.name} 
                            to={item.to}
                            className={`block px-6 py-3 text-xs tracking-widest transition-colors ${
                              location.pathname.startsWith('/gallery/') 
                                ? 'text-white/70 hover:bg-white/5 hover:text-white' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                            }`}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Language Switcher */}
            <div className={`flex items-center gap-3 text-xs font-bold tracking-widest ${
               (isScrolled || isMobileMenuOpen) ? 'text-white' : (isTransparentPage ? 'text-white' : 'text-black')
            }`}>
              <button onClick={() => setLanguage('de')} className={`hover:opacity-100 transition-opacity ${language === 'de' ? 'opacity-100 underline underline-offset-4' : 'opacity-40'}`}>DE</button>
              <span className="opacity-30">|</span>
              <button onClick={() => setLanguage('en')} className={`hover:opacity-100 transition-opacity ${language === 'en' ? 'opacity-100 underline underline-offset-4' : 'opacity-40'}`}>EN</button>
              <span className="opacity-30">|</span>
              <button onClick={() => setLanguage('bs')} className={`hover:opacity-100 transition-opacity ${language === 'bs' ? 'opacity-100 underline underline-offset-4' : 'opacity-40'}`}>BS</button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden focus:outline-none transition-colors duration-300 ${
              (isScrolled || isMobileMenuOpen) ? 'text-white' : (isTransparentPage ? 'text-white' : 'text-black')
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-[#111] transition-all duration-500 transform ${
          isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        } md:hidden pt-[100px]`}
      >
        <nav className="flex flex-col p-8 space-y-6">
          {navLinks.map((link) => (
            <div key={link.name} className="border-b border-white/10 pb-4">
               {link.hasDropdown ? (
                 <>
                  <div className="text-white font-light text-2xl tracking-wide mb-2">{link.name}</div>
                  <div className="flex flex-col gap-3 pl-4">
                    {link.dropdownItems.map(item => (
                      <Link
                        key={item.name}
                        to={item.to}
                        className="text-white/60 font-light text-lg tracking-wide hover:text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                 </>
               ) : (
                <Link 
                  to={link.to} 
                  className="block text-white font-light text-2xl tracking-wide mb-2"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.onClick) link.onClick(e);
                  }}
                >
                  {link.name}
                </Link>
               )}
            </div>
          ))}
          
          {/* Mobile Language Switcher */}
          <div className="pt-8 flex gap-6 text-xl font-light">
             <button onClick={() => {setLanguage('de'); setIsMobileMenuOpen(false)}} className={`${language === 'de' ? 'text-white font-bold' : 'text-white/40'}`}>DE</button>
             <button onClick={() => {setLanguage('en'); setIsMobileMenuOpen(false)}} className={`${language === 'en' ? 'text-white font-bold' : 'text-white/40'}`}>EN</button>
             <button onClick={() => {setLanguage('bs'); setIsMobileMenuOpen(false)}} className={`${language === 'bs' ? 'text-white font-bold' : 'text-white/40'}`}>BS</button>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
