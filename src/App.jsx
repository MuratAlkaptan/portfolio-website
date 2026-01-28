import { useState } from 'react';
import { content } from './data/content';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import EducationSection from './components/sections/EducationSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';

function App() {
  const [language, setLanguage] = useState('en');
  const t = content[language];

  return (
    <div className="bg-slate-900 text-slate-100">
      <Navbar language={language} setLanguage={setLanguage} t={t} />

      <div className="scroll-container">
        <HeroSection id="home" t={t.hero} />
        <AboutSection id="about" t={t.about} />
        <ExperienceSection id="experience" t={t.experience} />
        <ProjectsSection id="projects" t={t.projects} />
        <SkillsSection id="skills" t={t.skills} />
        <EducationSection id="education" t={t.education} />
        <ContactSection id="contact" t={t.contact} />
      </div>

      <Footer t={t.footer} />
    </div>
  );
}

export default App;
