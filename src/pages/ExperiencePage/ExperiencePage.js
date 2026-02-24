import React from 'react';
import ExpNavbar from '../../components/ExpNavbar/ExpNavbar';
import ExpHero from '../../components/ExpHero/ExpHero';
import WorkHistory from '../../components/WorkHistory/WorkHistory';
import Skills from '../../components/Skills/Skills';
import Education from '../../components/Education/Education';
import CTACard from '../../components/CTACard/CTACard';
import ExpFooter from '../../components/ExpFooter/ExpFooter';
import './ExperiencePage.css';

const ExperiencePage = () => {
  return (
    <div className="exp-page">
      <ExpNavbar />
      <main>
        <ExpHero />
        <section className="exp-page__body" id="experience">
          <div className="exp-container">
            <div className="exp-page__grid">
              <div className="exp-page__left">
                <WorkHistory />
                <Education />
              </div>
              <div className="exp-page__right">
                <Skills />
                <CTACard />
              </div>
            </div>
          </div>
        </section>
      </main>
      <ExpFooter />
    </div>
  );
};

export default ExperiencePage;
