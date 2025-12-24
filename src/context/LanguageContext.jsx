import React, { createContext, useState, useContext } from 'react';

// Rečnik prevoda
const translations = {
  de: {
    nav: {
      about: "ÜBER UNS",
      team: "UNSER TEAM",
      projects: "REFERENZEN",
      gallery: "GALERIE",
      galleryItems: {
        models3d: "3D MODELLE",
        formwork: "SCHALUNGSPLÄNE",
        reinforcement: "BEWEHRUNGSPLÄNE"
      },
      galleryDesc: {
        '3d': "Visualisierung unserer Projekte durch detaillierte 3D-Modelle.",
        'formwork': "Präzise Schalungspläne für eine effiziente Ausführung.",
        'reinforcement': "Detaillierte Bewehrungspläne garantieren Stabilität und Haltbarkeit."
      },
      contact: "KONTAKT"
    },
    hero: {
      slide1: {
        tag: "BAUPLANUNG",
        line1: "Ihr Partner für",
        line2: "Schalungspläne",
        desc: "Präzise Erstellung von Schalungs- und Bewehrungsplänen für anspruchsvolle Hochbauprojekte.",
        btn: "LEISTUNGEN ANSEHEN"
      },
      slide2: {
        tag: "TEHNOPLAN GMBH",
        line1: "Die offizielle",
        line2: "Website",
        desc: "Ingenieurleistungen auf höchstem Niveau. Wir verwandeln komplexe Entwürfe in baufertige Pläne.",
        btn: "KONTAKT AUFNEHMEN"
      },
      slide3: {
        tag: "INGENIEURWESEN",
        line1: "Präzision im",
        line2: "Detail",
        desc: "Von der ersten Skizze bis zur Fertigstellung – wir garantieren Qualität und Termintreue.",
        btn: "UNSERE PROJEKTE"
      }
    },
    about: {
      title: "ÜBER UNS",
      subtitle: "Planungsbüro Tehnoplan",
      established: "Gegründet 2013",
      p1: "Das Planungsbüro Tehnoplan wurde im Jahre 2013 gegründet.",
      p2: "Unsere Haupttätigkeit ist die Ausarbeitung der Schalungs- und Bewehrungspläne für verschiedenen Objekte, vom Wohnungsbau bis zu Industriegebäuden.",
      p3: "Mit unserem jungen dynamischen Team konnten wir jedes Jahr viele Objekte erfolgreich bis zur Ausführung begleiten.",
      p4: "Bisher haben wir gute Erfahrungen im Ingenieurhochbau gesammelt und durften namhafte Planungsbüros in der Schweiz unterstützen.",
      p5: "Mit ständiger Qualitätskontrolle, Wissenstransfer und permanenter Erweiterung vom Knowhow hat sich Tehnoplan zu einem starken Partner im Ingenieurhochbau entwickelt.",
      p6: "Unsere Kapazitäten und attraktive Konditionen bieten viele Möglichkeiten für eine erfolgreiche Zusammenarbeit.",
      stats: {
        projects: "Fertige Projekte",
        team: "Teammitglieder",
        years: "Jahre Erfahrung"
      }
    },
    contact: {
      label: "KONTAKT",
      title: "Starten wir",
      titleItalic: "Ihr Projekt.",
      email: "E-MAIL",
      address: "ADRESSE",
      phone: "TELEFON",
      formName: "Ihr Name",
      formEmail: "Ihre E-Mail",
      formMsg: "Nachricht",
      send: "SENDEN"
    },
    footer: {
      desc: "Inženjering, projektovanje i konsalting. Vaš pouzdan partner za visokogradnju i arhitektonska rešenja.",
      menu: "MENU",
      contact: "KONTAKT",
      rights: "© 2025 TEHNOPLAN D.O.O. — DESIGN BY AMGRAPHIC"
    }
  },
  en: {
    nav: {
      about: "ABOUT US",
      team: "OUR TEAM",
      projects: "PROJECTS",
      gallery: "GALLERY",
      galleryItems: {
        models3d: "3D MODELS",
        formwork: "FORMWORK PLANS",
        reinforcement: "REINFORCEMENT PLANS"
      },
      galleryDesc: {
        '3d': "Visualization of our projects through detailed 3D models.",
        'formwork': "Precise formwork plans for efficient execution.",
        'reinforcement': "Detailed reinforcement plans ensure stability and durability."
      },
      contact: "CONTACT"
    },
    hero: {
      slide1: {
        tag: "CONSTRUCTION PLANNING",
        line1: "Your Partner for",
        line2: "Formwork Plans",
        desc: "Precise creation of formwork and reinforcement plans for demanding high-rise projects.",
        btn: "VIEW SERVICES"
      },
      slide2: {
        tag: "TEHNOPLAN LLC",
        line1: "The Official",
        line2: "Website",
        desc: "Engineering services at the highest level. We transform complex designs into construction-ready plans.",
        btn: "GET IN TOUCH"
      },
      slide3: {
        tag: "ENGINEERING",
        line1: "Precision in",
        line2: "Detail",
        desc: "From the first sketch to completion – we guarantee quality and adherence to schedules.",
        btn: "OUR PROJECTS"
      }
    },
    about: {
      title: "ABOUT US",
      subtitle: "Planning Office Tehnoplan",
      established: "Established 2013",
      p1: "Tehnoplan Planning Office was founded in 2013.",
      p2: "Our main activity is the preparation of formwork and reinforcement plans for various objects, from residential construction to industrial buildings.",
      p3: "With our young dynamic team, we have been able to successfully accompany many objects to execution every year.",
      p4: "So far, we have gained good experience in structural engineering and have been allowed to support renowned planning offices in Switzerland.",
      p5: "With constant quality control, knowledge transfer, and permanent expansion of know-how, Tehnoplan has developed into a strong partner in structural engineering.",
      p6: "Our capacities and attractive conditions offer many opportunities for successful cooperation.",
      stats: {
        projects: "Completed Projects",
        team: "Team Members",
        years: "Years Experience"
      }
    },
    contact: {
      label: "CONTACT",
      title: "Let's Start",
      titleItalic: "Your Project.",
      email: "E-MAIL",
      address: "ADDRESS",
      phone: "PHONE",
      formName: "Your Name",
      formEmail: "Your Email",
      formMsg: "Message",
      send: "SEND"
    },
    footer: {
      desc: "Engineering, design, and consulting. Your reliable partner for high-rise construction and architectural solutions.",
      menu: "MENU",
      contact: "CONTACT",
      rights: "© 2025 TEHNOPLAN D.O.O. — DESIGN BY AMGRAPHIC"
    }
  },
  bs: {
    nav: {
      about: "O NAMA",
      team: "NAŠ TIM",
      projects: "PROJEKTI",
      gallery: "GALERIJA",
      galleryItems: {
        models3d: "3D MODELI",
        formwork: "PLANOVI OPLATE",
        reinforcement: "PLANOVI ARMATURE"
      },
      galleryDesc: {
        '3d': "Vizualizacija naših projekata kroz detaljne 3D modele.",
        'formwork': "Precizni planovi oplate za efikasnu izvedbu.",
        'reinforcement': "Detaljni planovi armature osiguravaju stabilnost i trajnost."
      },
      contact: "KONTAKT"
    },
    hero: {
      slide1: {
        tag: "GRAĐEVINSKO PLANIRANJE",
        line1: "Vaš Partner za",
        line2: "Planove Oplate",
        desc: "Precizna izrada planova oplate i armature za zahtjevne projekte visokogradnje.",
        btn: "POGLEDAJ USLUGE"
      },
      slide2: {
        tag: "TEHNOPLAN D.O.O.",
        line1: "Zvanična Web",
        line2: "Stranica",
        desc: "Inženjerske usluge na najvišem nivou. Pretvaramo složene nacrte u planove spremne za gradnju.",
        btn: "KONTAKTIRAJTE NAS"
      },
      slide3: {
        tag: "INŽENJERING",
        line1: "Preciznost u",
        line2: "Detaljima",
        desc: "Od prve skice do završetka – garantujemo kvalitet i poštovanje rokova.",
        btn: "NAŠI PROJEKTI"
      }
    },
    about: {
      title: "O NAMA",
      subtitle: "Projektni biro Tehnoplan",
      established: "Osnovano 2013",
      p1: "Projektni biro Tehnoplan osnovan je 2013. godine.",
      p2: "Naša osnovna djelatnost je izrada planova oplate i armature za različite objekte, od stambene izgradnje do industrijskih objekata.",
      p3: "Sa našim mladim i dinamičnim timom, svake godine uspješno pratimo mnoge objekte do same realizacije.",
      p4: "Do sada smo stekli značajno iskustvo u visokogradnji i imali priliku podržati renomirane projektne biroe u Švicarskoj.",
      p5: "Uz stalnu kontrolu kvaliteta, transfer znanja i kontinuirano širenje know-how-a, Tehnoplan se razvio u snažnog partnera u visokogradnji.",
      p6: "Naši kapaciteti i atraktivni uslovi nude mnoge mogućnosti za uspješnu saradnju.",
      stats: {
        projects: "Završeni Projekti",
        team: "Članovi Tima",
        years: "Godina Iskustva"
      }
    },
    contact: {
      label: "KONTAKT",
      title: "Započnimo",
      titleItalic: "Vaš Projekt.",
      email: "E-MAIL",
      address: "ADRESA",
      phone: "TELEFON",
      formName: "Vaše Ime",
      formEmail: "Vaš Email",
      formMsg: "Poruka",
      send: "POŠALJI"
    },
    footer: {
      desc: "Inženjering, projektovanje i savjetovanje. Vaš pouzdan partner za visokogradnju i arhitektonska rješenja.",
      menu: "MENI",
      contact: "KONTAKT",
      rights: "© 2025 TEHNOPLAN D.O.O. — DESIGN BY AMGRAPHIC"
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('de'); // Default language

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (let k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
// Force update
