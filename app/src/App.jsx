import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import ProjectsShowcase from './components/ProjectsShowcase';
import SecurityPosture from './components/SecurityPosture';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('fr');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  return (
    <>
      <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero lang={lang} />
        <ArchitectureDiagram lang={lang} />
        <ProjectsShowcase lang={lang} />
        <SecurityPosture lang={lang} />
        <ExperienceSection lang={lang} />
        <CertificationsSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
