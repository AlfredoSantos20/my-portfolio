import React, { Suspense, lazy, useEffect } from 'react';
import Navbar from './Navbar/Navbar.jsx';
import AboutOverlay from '../components/cinematic/AboutOverlay.jsx';
import Services from './Services/Services.jsx';
import Contact from './Contact/Contact.jsx';
import Footer from './Footer/Footer.jsx';
import CinematicScrollExperience from '../components/cinematic/CinematicScrollExperience.jsx';
import '../../public/assets/styles/global.css';

const Project = lazy(() => import('./Project/Project.jsx'));
const GithubContributions = lazy(() => import('./GithubContributions/GithubContributions.jsx'));

const SectionFallback = () => <div className="min-h-[60vh]" aria-hidden="true" />;


const Front = () => {

  useEffect(() => {
    function sync() {
      const key = location.hash.slice(1);
      const target = { projects: 'work', details: 'contact', services: 'skills', next: 'contact' }[key];
      if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'instant' });
    }
    sync();
    const id = requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });
    window.addEventListener('hashchange', sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  return (
    <div className="overflow-x-clip bg-[var(--page-bg)]">
      <a href="#about" className="skip-link">Skip to portfolio</a>
      <Navbar />
      <main id="main">
        <CinematicScrollExperience />
        <AboutOverlay />
        <section id="skills">
          <div className="bg-grid-light px-4 sm:px-6 md:px-10">
            <div className="mx-auto max-w-7xl">
              <Services />
            </div>
          </div>
        </section>
        <section id="work" className="bg-grid-light scroll-mt-8 px-4 sm:px-6 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={<SectionFallback />}>
              <Project />
            </Suspense>
          </div>
        </section>
        <section id="github" className="bg-grid-light scroll-mt-8 px-4 sm:px-6 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={<SectionFallback />}>
              <GithubContributions />
            </Suspense>
          </div>
        </section>
        <Contact />
      </main>
      <div className="px-4 pt-6 pb-28 md:pb-10"><Footer /></div>
    </div>
  );
};

export default Front;
