import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Activities from './components/Activities';
import Workshops from './components/Workshops';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyBanner from './components/PrivacyBanner';
import ProfilePage from './components/ProfilePage';
import EducationPage from './components/EducationPage';
import SkillsPage from './components/SkillsPage';
import ProjectsPage from './components/ProjectsPage';
import CaseTypes from './components/CaseTypes';
import Chatbot from './components/Chatbot';
import ExpertisePage from './components/ExpertisePage';
import ContactPage from './components/ContactPage';

const App: React.FC = () => {
  const [showPrivacyBanner, setShowPrivacyBanner] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const consent = localStorage.getItem('privacyConsent');
    if (!consent) {
      setShowPrivacyBanner(true);
    }
  }, []);

  const handleAcceptPrivacy = () => {
    localStorage.setItem('privacyConsent', 'true');
    setShowPrivacyBanner(false);
  };
  
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

  return (
    <div className="bg-[#1a2e2e] text-[#f3e9d2] font-sans leading-relaxed">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <Profile onNavigate={handleNavigate} />
            <Education onNavigate={handleNavigate} />
            <Skills onNavigate={handleNavigate} />
            <CaseTypes onNavigate={handleNavigate} />
            <Projects onNavigate={handleNavigate} />
            <Certifications />
            <Activities />
            <Workshops />
            <Contact onNavigate={handleNavigate} />
          </>
        )}
        {currentPage === 'profile' && <ProfilePage onNavigate={handleNavigate} />}
        {currentPage === 'education' && <EducationPage onNavigate={handleNavigate} />}
        {currentPage === 'skills' && <SkillsPage onNavigate={handleNavigate} />}
        {currentPage === 'projects' && <ProjectsPage onNavigate={handleNavigate} />}
        {currentPage === 'expertise' && <ExpertisePage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>
      <Footer />
      {showPrivacyBanner && <PrivacyBanner onAccept={handleAcceptPrivacy} />}
      <Chatbot />
    </div>
  );
};

export default App;