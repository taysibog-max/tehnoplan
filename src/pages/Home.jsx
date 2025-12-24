import React, { useState, useEffect } from 'react';
import HeroSlider from '../components/HeroSlider';
import ContactSection from '../components/ContactSection';
import Preloader from '../components/Preloader';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if preloader has already been shown in this session
    const hasSeenPreloader = sessionStorage.getItem('hasSeenPreloader');
    
    if (hasSeenPreloader) {
      setLoading(false);
    } else {
      // If not seen, keep loading true (default)
      // and mark as seen for next time
      sessionStorage.setItem('hasSeenPreloader', 'true');
    }
  }, []);

  return (
    <>
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <HeroSlider />
      <ContactSection />
    </>
  );
};

export default Home;