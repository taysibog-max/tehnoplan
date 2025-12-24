import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

// Ovo je privremena lista slika. 
// Kada dodate svoje slike u odgovarajuće foldere u public/gallery/, 
// ažurirajte ovaj popis imenima vaših datoteka.
const galleryData = {
  '3d': [
    '1.UG-Unterzuge-Et-23-4.jpg',
    '1111.jpg',
    '1111.png',
    '13.jpg',
    '1414.jpg',
    '2-1.jpg',
    '2345-scaled.jpg',
    '3-1.jpg',
    '4.jpg',
    'Arbon-2.jpg',
    'Armatura-1.jpg',
    'Decke-Et-2526.jpg',
    'Heiden-1.jpg',
    'Heiden-4.jpg',
    'MFH-in-Herisau.png',
    'N1.jpg',
    'Neubau-Amriswil_1.png',
    'Neubau-Amriswil_2.png',
    'Neubau-Bischofszell.jpg',
    'Neubau-Kreuzlingen.png',
    'Neubau-Niederuzwil.png',
    'Neubau-Wangi_1.png',
    'Neubau-Wangi_2.png',
    'Nezbau-Matzingen_1.png',
    'Nezbau-Matzingen.png'
  ],
  'formwork': [
    'Schalungsplanen_page-0001.jpg',
    'Schalungsplanen_page-0002.jpg',
    'Schalungsplanen_page-0003.jpg',
    'Schalungsplanen_page-0004.jpg',
    'Schalungsplanen_page-0005.jpg',
    'Schalungsplanen_page-0006.jpg',
    'Schalungsplanen_page-0007.jpg',
    'Schalungsplanen_page-0008.jpg',
    'Schalungsplanen_page-0009.jpg',
    'Schalungsplanen_page-0010.jpg'
  ],
  'reinforcement': [
    'Bewehrungsplanen_page-0001.jpg',
    'Bewehrungsplanen_page-0002.jpg',
    'Bewehrungsplanen_page-0003.jpg',
    'Bewehrungsplanen_page-0004.jpg',
    'Bewehrungsplanen_page-0005.jpg',
    'Bewehrungsplanen_page-0006.jpg',
    'Bewehrungsplanen_page-0007.jpg',
    'Bewehrungsplanen_page-0008.jpg',
    'Bewehrungsplanen_page-0009.jpg',
    'Bewehrungsplanen_page-0010.jpg'
  ]
};

// Komponenta za lazy loading slika s IntersectionObserver
const LazyImage = ({ src, alt, className }) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [imageRef, setImageRef] = useState(null);

  React.useEffect(() => {
    let observer;
    let didCancel = false;

    if (imageRef && imageSrc !== src) {
      if (IntersectionObserver) {
        observer = new IntersectionObserver(
          entries => {
            entries.forEach(entry => {
              if (
                !didCancel &&
                (entry.intersectionRatio > 0 || entry.isIntersecting)
              ) {
                setImageSrc(src);
                observer.unobserve(imageRef);
              }
            });
          },
          {
            threshold: 0.01,
            rootMargin: '75%'
          }
        );
        observer.observe(imageRef);
      } else {
        // Fallback for older browsers
        setImageSrc(src);
      }
    }
    return () => {
      didCancel = true;
      if (observer && observer.unobserve) {
        observer.unobserve(imageRef);
      }
    };
  }, [src, imageSrc, imageRef]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-800">
      {/* Placeholder / Loading State */}
      <div 
        className={`absolute inset-0 bg-[#222] transition-opacity duration-500 ${imageSrc ? 'opacity-0' : 'opacity-100'}`} 
      />
      
      <img
        ref={setImageRef}
        src={imageSrc}
        alt={alt}
        className={`${className} transition-opacity duration-700 ${imageSrc ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy"
      />
    </div>
  );
};

const GalleryPage = ({ type }) => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Određujemo naslov i folder na temelju tipa
  let titleKey = '';
  let folderName = '';
  
  switch(type) {
    case '3d':
      titleKey = 'nav.galleryItems.models3d';
      folderName = '3d';
      break;
    case 'formwork':
      titleKey = 'nav.galleryItems.formwork';
      folderName = 'formwork';
      break;
    case 'reinforcement':
      titleKey = 'nav.galleryItems.reinforcement';
      folderName = 'reinforcement';
      break;
    default:
      titleKey = 'nav.gallery';
      folderName = '3d';
  }

  const images = galleryData[folderName] || [];

  // Funkcije za navigaciju kroz lightbox
  const openLightbox = (img) => setSelectedImage(img);
  const closeLightbox = () => setSelectedImage(null);
  
  const nextImage = (e) => {
    e.stopPropagation();
    const currentIndex = images.indexOf(selectedImage);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const currentIndex = images.indexOf(selectedImage);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  return (
    <div className="bg-[#111] min-h-screen pt-[90px]">
      {/* Hero Section */}
      <section className="bg-black text-white px-6 md:px-24 pt-24 pb-24 md:pb-32 relative overflow-hidden">
        {/* Architectural Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #333 1px, transparent 1px),
              linear-gradient(to bottom, #333 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        <div className="container mx-auto max-w-[1400px] relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-light tracking-wide leading-[0.9] mb-6 uppercase">
                {t(titleKey)}
              </h1>
              <p className="max-w-xl text-sm md:text-base text-white/70 leading-relaxed font-light">
                {t(`galleryDesc.${type}`)}
              </p>
            </div>
            <div className="text-xs tracking-[0.3em] uppercase text-white/40">
              Tehnoplan<br />
              Gallery Collection
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 md:px-24 py-16 md:py-24 bg-[#111] relative">
         {/* Extended Grid Background */}
         <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #444 1px, transparent 1px),
              linear-gradient(to bottom, #444 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="container mx-auto max-w-[1400px] relative z-10">
          {images.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {images.map((img, index) => (
                <div 
                  key={index} 
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#222] shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-white/10"
                  onClick={() => openLightbox(img)}
                >
                  <LazyImage
                    src={`/gallery/${folderName}/${img}`}
                    alt={`${type} ${index + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
                  
                  {/* Architectural Overlay Lines */}
                  <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100 scale-90 group-hover:scale-100">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20">
                      <ZoomIn className="text-white h-8 w-8" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-white/10 rounded-2xl bg-[#1a1a1a]">
              <p className="text-xl text-white/40 font-serif mb-2">Galerija je trenutno prazna</p>
              <p className="text-sm text-white/20">Slike uskoro dolaze.</p>
              
              {/* Uputa za developera/korisnika - vidljivo samo u dev modu ili ako želite */}
              <div className="mt-8 p-4 bg-yellow-50 text-yellow-800 text-xs text-left max-w-md rounded">
                <strong>UPUTA ZA DODAVANJE SLIKA:</strong>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Stavite slike u folder: <code>public/gallery/{folderName}/</code></li>
                  <li>Otvorite fajl <code>src/pages/GalleryPage.jsx</code></li>
                  <li>Dodajte nazive slika u <code>galleryData</code> objekt na vrhu fajla.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X size={40} strokeWidth={1} />
          </button>

          <button 
            className="absolute left-4 md:left-10 text-white/50 hover:text-white transition-colors p-4"
            onClick={prevImage}
          >
            <ChevronLeft size={40} strokeWidth={1} />
          </button>

          <div 
            className="relative max-h-[85vh] max-w-[90vw] overflow-hidden" 
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/gallery/${folderName}/${selectedImage}`}
              alt="Full screen view"
              className="max-h-[85vh] max-w-full object-contain shadow-2xl"
            />
          </div>

          <button 
            className="absolute right-4 md:right-10 text-white/50 hover:text-white transition-colors p-4"
            onClick={nextImage}
          >
            <ChevronRight size={40} strokeWidth={1} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
// Force update
