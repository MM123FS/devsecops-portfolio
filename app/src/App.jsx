import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStackSection from './components/TechStackSection';
import FormationsSection from './components/FormationsSection';
import CvSection from './components/CvSection';
import ProjectsSection from './components/ProjectsSection';
import BtsSection from './components/BtsSection';
import Footer from './components/Footer';
import { portfolioData, ROLE_IDS } from './data/portfolioData';

function readInitialRole() {
  const raw = new URLSearchParams(window.location.search).get('role');
  return ROLE_IDS.includes(raw) ? raw : 'devsecops';
}

function readInitialTech() {
  return new URLSearchParams(window.location.search).get('tech') || '';
}

export default function App() {
  const [lang, setLang] = useState('fr');
  const [role, setRole] = useState(readInitialRole);
  const [selectedTech, setSelectedTech] = useState(readInitialTech);
  const [activeSection, setActiveSection] = useState('hero');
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
    if (selectedTech) {
      url.searchParams.set('tech', selectedTech);
    } else {
      url.searchParams.delete('tech');
    }
    window.history.replaceState({}, '', url.toString());
  }, [role, selectedTech]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Smooth scroll-spy indicator
  useEffect(() => {
    const ids = portfolioData.nav.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
      />
      <main>
        <Hero lang={lang} role={role} setRole={setRole} />
        <TechStackSection
          lang={lang}
          selectedTech={selectedTech}
          onSelectTech={setSelectedTech}
        />
        <FormationsSection lang={lang} />
        <CvSection lang={lang} />
        <ProjectsSection
          lang={lang}
          role={role}
          selectedTech={selectedTech}
          onClearTech={() => setSelectedTech('')}
        />
        <BtsSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </MotionConfig>
  );
}
