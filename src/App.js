import React, { useState, useEffect } from 'react';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import CTA from './components/CTA/CTA';
import ExperiencePage from './pages/ExperiencePage/ExperiencePage';
import ProjectDetail from './pages/ProjectDetail/ProjectDetail';

function App() {
  const [page, setPage] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Route: #/experience
  if (page === '#/experience') {
    return (
      <>
        <Background />
        <ExperiencePage />
      </>
    );
  }

  // Route: #/project/:id
  if (page.startsWith('#/project/')) {
    const projectId = page.replace('#/project/', '');
    return (
      <>
        <Background />
        <ProjectDetail
          projectId={projectId}
          onBack={(e) => {
            e.preventDefault();
            window.location.hash = '#/';
          }}
        />
      </>
    );
  }

  return (
    <div className="app">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <CTA />
      </main>
    </div>
  );
}

export default App;
