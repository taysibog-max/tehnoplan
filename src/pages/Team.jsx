import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowDown } from 'lucide-react';

// Real team data from public/team folder
const teamFiles = [
  "1.-Albin-Alic-Teamleiter.jpg",
  "2.-Edin-Muratovic-Bachelor-Ingenieur.jpg",
  "3.-Muriz-Hrustanovic-Bachelor-Ingenieur.jpg",
  "4.-Senija-Djedovic-Bachelor-Ingenieur.jpg",
  "5.-Aladin-Talovic-Bachelor-Ingenieur.jpg",
  "6.-Samra-Hasanovic-Bachelor-Ingenieur.jpg",
  "7.-Mehmed-Besic-Bachelor-Ingenieur.jpg",
  "8.-Dzenana-Sekic-Bachelor-Ingenieur.jpg",
  "9.-Selmir-Omic-Bachelor-Ingenieur.jpg",
  "10.-Majda-Hrustanovic-Bachelor-Ingenieur.jpg",
  "11.-Emina-Tabakovic-Bachelor-Ingenieur.jpg",
  "12.-Sanida-Subasic-Bachelor-Ingenieur.jpg",
  "13.-Lejla-Basic-Bachelor-Ingenieur.jpg"
];

// Helper to parse filename into data
const parseTeamMember = (filename) => {
  const raw = filename.replace('.jpg', '');
  const parts = raw.split('-');
  const cleanParts = parts.filter(p => !p.match(/^\d+\.$/));
  const firstName = cleanParts[0];
  const lastName = cleanParts[1];
  const positionParts = cleanParts.slice(2);
  const position = positionParts.join(' ');

  return {
    id: filename,
    name: `${firstName} ${lastName}`,
    role: position,
    image: `/team/${filename}`
  };
};

const teamMembers = teamFiles.map(parseTeamMember);

const Team = () => {
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white min-h-screen pt-[90px]">
      
      {/* 1. HERO HEADER */}
      <section className="bg-white px-6 md:px-24 pt-24 pb-32 border-b border-gray-100 relative min-h-[60vh] flex flex-col justify-center">
         <div className="container mx-auto max-w-[1600px]">
             <h1 className="text-[12vw] leading-[0.8] font-serif tracking-tighter text-black mb-12 mix-blend-difference">
               UNSER <br/>
               <span className="italic text-gray-400">TEAM</span>
             </h1>
             <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                <p className="max-w-xl text-xl font-light text-gray-500 leading-relaxed">
                  Stručnjaci za inženjering. Vizionari za arhitekturu. Ljudi koji grade budućnost.
                </p>
                <div className="hidden md:block w-32 h-[1px] bg-black"></div>
             </div>
         </div>

         {/* Animated Scroll Indicator */}
         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
            <span className="text-[10px] tracking-[0.3em] uppercase text-black font-medium">Scroll</span>
            <ArrowDown size={20} strokeWidth={1} className="text-black" />
         </div>
      </section>

      {/* 2. TEAM GRID */}
      <section className="px-6 md:px-24 py-32 bg-gray-50">
        <div className="container mx-auto max-w-[1600px]">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            
            {teamMembers.map((member, index) => (
              <div 
                key={member.id} 
                className={`group fade-up opacity-0 translate-y-16 transition-all duration-1000 ease-out ${
                   index % 3 === 1 ? 'lg:translate-y-24' : ''
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Image Container - Removed Social Links Overlay */}
                <div className="relative aspect-[3/4] overflow-hidden mb-8">
                  <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="relative z-10 w-full h-full object-cover filter grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src="https://via.placeholder.com/400x600?text=No+Image";
                    }}
                  />
                </div>

                {/* Typography */}
                <div className="border-t border-black/10 pt-6 group-hover:border-black transition-colors duration-500">
                  <h3 className="text-2xl font-serif text-black mb-1 group-hover:translate-x-2 transition-transform duration-500">
                    {member.name}
                  </h3>
                  <div className="flex items-center justify-between">
                     <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-black transition-colors delay-100">
                       {member.role}
                     </span>
                     <ArrowRight size={16} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* 3. CULTURE / JOIN */}
      <section className="bg-black text-white py-32 px-6 md:px-24 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-zinc-900 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

         <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="max-w-xl">
               <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                 Kultur der <br/><span className="italic text-gray-500">Exzellenz</span>
               </h2>
               <p className="text-gray-400 text-lg leading-relaxed mb-8">
                 Wir glauben an flache Hierarchien, ständige Weiterbildung und die Leidenschaft für Details. Jeder Plan zählt.
               </p>
               <a href="#" className="inline-block border-b border-white pb-1 text-sm tracking-[0.25em] uppercase hover:text-gray-400 hover:border-gray-400 transition-colors">
                 Karriere bei Tehnoplan
               </a>
            </div>
            <div className="w-full md:w-auto">
               <div className="w-48 h-48 rounded-full border border-white/20 flex items-center justify-center relative animate-[spin_10s_linear_infinite]">
                  <div className="text-[10px] uppercase tracking-widest text-white/50 absolute w-full h-full text-center pt-2">
                     Join • Our • Team • Now •
                  </div>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Team;
// Force update
