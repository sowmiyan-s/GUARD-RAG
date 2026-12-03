import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductShowcase } from './components/ProductShowcase';
import { ProductStorySection } from './components/ProductStorySection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { QuickstartSection } from './components/QuickstartSection';
import { DocsPage, DOC_SECTIONS } from './components/DocsPage';
import { Footer } from './components/Footer';

export type ThemeMode = 'dark' | 'light';

function parseDocsHash(): { isDocs: boolean; sectionId: string } {
  const hash = window.location.hash;
  if (hash.startsWith('#/docs')) {
    const slug = hash.replace(/^#\/docs\/?/, '').trim();
    const valid = DOC_SECTIONS.some((s) => s.id === slug);
    return { isDocs: true, sectionId: valid ? slug : DOC_SECTIONS[0].id };
  }
  return { isDocs: false, sectionId: DOC_SECTIONS[0].id };
}

function getInitialTheme(): ThemeMode {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramTheme = params.get('theme');
    if (paramTheme === 'light' || paramTheme === 'dark') return paramTheme;
    const saved = localStorage.getItem('guardrag-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export const App: React.FC = () => {
  const [route, setRoute] = useState(parseDocsHash);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('guardrag-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseDocsHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const openDocs = (sectionId = DOC_SECTIONS[0].id) => {
    window.location.hash = `#/docs/${sectionId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = (anchor?: string) => {
    if (anchor) {
      window.location.hash = anchor;
    } else {
      window.location.hash = '#/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fafafa] text-zinc-950 transition-colors duration-300 dark:bg-[#060709] dark:text-[#f4f4f5]">
        <Navbar
          isDocs={route.isDocs}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenDocs={() => openDocs()}
          onGoHome={goHome}
        />
        {route.isDocs ? (
          <DocsPage
            activeSectionId={route.sectionId}
            onSelectSection={(id) => openDocs(id)}
            onBackHome={() => goHome()}
          />
        ) : (
          <main>
            <HeroSection onOpenDocs={() => openDocs()} />
            <ProductShowcase />
            <ProductStorySection />
            <ApplicationsSection />
            <ComparisonMatrix />
            <QuickstartSection />
          </main>
        )}
        <Footer theme={theme} onOpenDocs={openDocs} />
      </div>
    </MotionConfig>
  );
};

export default App;
