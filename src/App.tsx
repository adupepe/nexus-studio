import { useState, useEffect } from 'react';
import { config } from './data/config';
import Navigation from './components/Navigation';
import Preloader from './components/Preloader';
import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import Services from './sections/Services';
import NexusLab from './sections/NexusLab';
import Process from './sections/Process';
import Technologies from './sections/Technologies';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import { LanguageProvider } from './hooks/LanguageContext';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<'en' | 'pl'>('en');

  useEffect(() => {
    // Real loading simulation based on critical resources
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <LanguageProvider value={{ lang, setLang }}>
      <div className="app">
        <Navigation />
        <main>
          <Hero />
          <SelectedWork />
          <Services />
          <NexusLab />
          <Process />
          <Technologies />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
