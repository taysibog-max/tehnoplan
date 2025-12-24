import React from 'react';
import { Routes, Route, BrowserRouter, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import References from './pages/References';
import GalleryPage from './pages/GalleryPage';
import { LanguageProvider } from './context/LanguageContext';

// ScrollToTop component to reset scroll on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename="/novisajt">
        <ScrollToTop />
        <div className="min-h-screen bg-white flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/references" element={<References />} />
              <Route path="/gallery/3d" element={<GalleryPage type="3d" />} />
              <Route path="/gallery/formwork" element={<GalleryPage type="formwork" />} />
              <Route path="/gallery/reinforcement" element={<GalleryPage type="reinforcement" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
// Force update
