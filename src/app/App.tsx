import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Capabilities } from './components/Capabilities';
import { Products } from './components/Products';
import { Partners } from './components/Partners';
import { Team } from './components/Team';
import { DevStatus } from './components/DevStatus';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { Language } from './i18n';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] overflow-x-hidden">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <Hero language={language} />
      <Philosophy language={language} />
      <Capabilities language={language} />
      <Products language={language} />
      <Partners language={language} />
      <Team language={language} />
      <DevStatus language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </div>
  );
}
