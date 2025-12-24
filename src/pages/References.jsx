import React, { useState } from 'react';

// Manual project configuration based on folders in public/projects
const projects = [
  {
    id: 'aupark',
    name: 'AuPark Wädenswil',
    folder: 'AuPark Wädenswil',
    cover: '1x1-2.jpg',
    images: ['1x1-2.jpg', '2x2-1.jpg', '3x3-2.jpg', '4x4-2.jpg'],
  },
  {
    id: 'ceres-living-pratteln',
    name: 'Ceres Living, Pratteln',
    folder: 'Ceres Living, Pratteln',
    cover: '1x1-1.jpg',
    images: ['1x1-1.jpg', '2x22.jpg', '3x3-1.jpg', '4x4-1.jpg'],
  },
  {
    id: 'migros-amriswil',
    name: 'Einkaufszentrum Migros, Amriswil',
    folder: 'Einkaufszentrum Migros, Amriswil',
    cover: 'm1.jpg',
    images: ['m1.jpg', 'm2.jpg', 'm3.jpg', 'm4.jpg'],
  },
  {
    id: 'emil-egger-haerkingen',
    name: 'Emil Egger H5 Härkingen',
    folder: 'Emil Egger H5 Härkingen',
    cover: '11-1.jpg',
    images: ['11-1.jpg', '22.jpg', '333.jpg', '444.jpg'],
  },
  {
    id: 'gema-gossau',
    name: 'GEMA Switzerland, Neubau Betriebsgebäude in Gossau',
    folder: 'GEMA Switzerland, Neubau Betriebsgebäude in Gossau',
    cover: 's1.jpg',
    images: ['s1-1.jpg', 's1.jpg', 's2-1.jpg', 's2.jpg', 's3.jpg', 's4.jpg', 's5.jpg', 's6.jpg', 's7.jpg', 's8.jpg'],
  },
  {
    id: 'alterswohnungen-heiligkreuz',
    name: 'Neubau Alterswohnungen, Heiligkreuz – St. Gallen',
    folder: 'Neubau Alterswohnungen, Heiligkreuz-St.Gallen',
    cover: 'o1.jpg',
    images: ['o1-1.jpg', 'o1.jpg', 'o2.jpg', 'o3.jpg', 'o4.jpg'],
  },
  {
    id: 'fachmarkt-ebnet',
    name: 'Neubau Fachmarkt Ebnet, Sirnach',
    folder: 'Neubau Fachmarkt Ebnet, Sirnach',
    cover: 'f1.jpg',
    images: ['f1.jpg', 'f2.jpg', 'f4.jpg', 'f5.jpg', 'f6.jpg'],
  },
  {
    id: 'halle-ete-bassersdorf',
    name: 'Neubau Halle 1, ETE Bassersdorf',
    folder: 'Neubau Halle 1, ETE Bassersdorf',
    cover: 'b1.jpg',
    images: ['b1.jpg', 'b2.jpg', 'b3.jpg', 'b4.jpg'],
  },
  {
    id: 'halle-30-stgallen',
    name: 'Neubau Halle 30, St. Gallen',
    folder: 'Neubau Halle 30, St.Gallen',
    cover: 'j1.jpg',
    images: ['j1.jpg', 'j2.jpg', 'j4.jpg'],
  },
  {
    id: 'mfh-bahnhofstrasse-guettingen',
    name: 'Neubau MFH Bahnhofstrasse, Güttingen',
    folder: 'Neubau MFH Bahnhofstrasse, Güttingen',
    cover: 't1.jpg',
    images: ['t1.jpg', 't2.jpg', 't3.jpg', 't4.jpg', 't5.jpg', 't6.jpg'],
  },
  {
    id: 'mfh-rebstockweg-staad',
    name: 'Neubau MFH Rebstockweg in Staad',
    folder: 'Neubau MFH Rebstockweg in Staad',
    cover: 'a1.jpg',
    images: ['a1.jpg', 'a2.jpg', 'a3.jpg', 'a4.jpg'],
  },
  {
    id: 'migros-herisau',
    name: 'Neubau Migros Herisau Zentrum, Kasernenstrasse 18',
    folder: 'Neubau Migros Herisau Zentrum, Kasernenstrasse 18, 9100 Herisau',
    cover: 'd1.jpg',
    images: ['d1.jpg', 'd2.jpg', 'd3.jpg', 'd4.jpg', 'd5.jpg', 'd6.jpg'],
  },
  {
    id: 'oac-chur',
    name: 'OAC Sportstätte Obere Au, Chur',
    folder: 'OAC Sportstätte Obere Au, Chur',
    cover: 'o1-1.jpg',
    images: ['o1-1.jpg', 'o2-1.jpg', 'o3-1.jpg'],
  },
  {
    id: 'peaks-place-laax',
    name: 'Peaks Place, Laax',
    folder: 'Peaks Place, Laax',
    cover: 'l1.jpg',
    images: ['l1.jpg', 'l2.jpg', 'l3.jpg'],
  },
  {
    id: 'stades-de-bienne',
    name: 'Stades de Bienne, Biel',
    folder: 'Stades de Bienne, Biel',
    cover: 's1-1.jpg',
    images: ['s1-1.jpg', 's2-1.jpg', 's3-1.jpg', 's4-1.jpg'],
  },
  {
    id: 'stoecklin-areal',
    name: 'Stöcklin Areal',
    folder: 'Stöcklin Areal',
    cover: 'uu1.jpg',
    images: ['uu1.jpg', 'uu2.jpg', 'uu3.jpg', 'uu4.jpg', 'uu5.jpg', 'uu6.jpg'],
  },
  {
    id: 'the-circle-zurich-airport',
    name: 'The Circle at Zürich Airport',
    folder: 'The Circle at Zürich Airport',
    cover: 'z4glavna.jpg',
    images: ['z1.jpg', 'z2.jpg', 'z3.jpg', 'z4glavna.jpg'],
  },
  {
    id: 'vollzugszentrum-bachtel',
    name: 'Vollzugszentrum Bachtel, Hinwil',
    folder: 'Vollzugszentrum Bachtel, Hinwil',
    cover: 's1-2.jpg',
    images: ['s1-2.jpg', 's2-2.jpg'],
  },
  {
    id: 'wueb-hinterbissau-heiden',
    name: 'WüB Hinterbissau in 9410 Heiden',
    folder: 'WüB Hinterbissau in 9410 Heiden',
    cover: 'h1.jpg',
    images: ['h1.jpg', 'h2.jpg', 'h3.jpg', 'h4.jpg', 'h5.jpg', 'h6.jpg'],
  },
];

const References = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="bg-white min-h-screen pt-[120px]">
      {/* Hero */}
      <section className="bg-black text-white px-6 md:px-24 pt-12 pb-24 md:pb-32">
        <div className="container mx-auto max-w-[1400px]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.9] mb-6">
                Referenzen
              </h1>
              <p className="max-w-xl text-sm md:text-base text-white/70 leading-relaxed">
                Auswahl realisierter Projekte im Hoch- und Ingenieurbau. Jedes Projekt steht für
                präzise Planung, klare Strukturen und architektonische Qualität.
              </p>
            </div>
            <div className="text-xs tracking-[0.3em] uppercase text-white/40">
              Tehnoplan<br />
              Structural &amp; Architectural Engineering
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-24 py-24 md:py-32 bg-gray-50">
        <div className="container mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openProject(project)}
                className="group text-left focus:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                  <img
                    src={`/projects/${project.folder}/${project.cover}`}
                    alt={project.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/800x600?text=Projekt';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors" />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-2">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-white/60">
                      Projekt
                    </span>
                    <h2 className="text-lg md:text-xl font-serif leading-snug text-white">
                      {project.name}
                    </h2>
                    <span className="text-[11px] uppercase tracking-[0.25em] text-white/60 group-hover:text-white">
                      Details ansehen
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal / Project Detail */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4 md:p-10">
          <div className="bg-white max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between gap-6 px-6 md:px-10 pt-6 md:pt-10 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-2xl md:text-3xl font-serif mb-2">{selectedProject.name}</h3>
                <p className="text-xs md:text-sm text-gray-500 max-w-xl">
                  Bilddokumentation der Ausführungsplanung. Weitere Details auf Anfrage verfügbar.
                </p>
              </div>
              <button
                type="button"
                onClick={closeProject}
                className="text-xs tracking-[0.25em] uppercase text-gray-400 hover:text-black"
              >
                Close
              </button>
            </div>

            {/* Images grid */}
            <div className="flex-1 overflow-y-auto p-4 md:p-10 bg-gray-50">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {selectedProject.images.map((img) => (
                  <div key={img} className="bg-white shadow-sm overflow-hidden">
                    <img
                      src={`/projects/${selectedProject.folder}/${img}`}
                      alt={`${selectedProject.name} ${img}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          'https://via.placeholder.com/800x600?text=Project+Image';
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default References;
