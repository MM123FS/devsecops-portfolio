import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import ProjectsShowcase from './components/ProjectsShowcase';
import SecurityPosture from './components/SecurityPosture';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import { ROLE_IDS } from './data/portfolioData';

function getInitialRole() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('role');
  return ROLE_IDS.includes(fromUrl) ? fromUrl : 'devsecops';
}

export default function App() {
  const [lang, setLang] = useState('fr');
  const [role, setRole] = useState(getInitialRole);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-role', role);
    const url = new URL(window.location.href);
    url.searchParams.set('role', role);
    window.history.replaceState({}, '', url.toString());
  }, [role]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero lang={lang} role={role} setRole={setRole} />
        <ArchitectureDiagram lang={lang} />
        <ProjectsShowcase lang={lang} role={role} />
        <SecurityPosture lang={lang} />
        <ExperienceSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </MotionConfig>
  );
}
