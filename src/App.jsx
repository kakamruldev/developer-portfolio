import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import EducationInterests from './components/EducationInterests';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar name={portfolioData.name} />
      <main>
        <Hero
          name={portfolioData.name}
          role={portfolioData.role}
          tagline={portfolioData.tagline}
          summary={portfolioData.heroSummary}
        />
        <About paragraphs={portfolioData.about} />
        <Services services={portfolioData.services} />
        <Skills skills={portfolioData.skills} />
        <Experience items={portfolioData.experience} />
        <EducationInterests
          education={portfolioData.education}
          interests={portfolioData.interests}
          goal={portfolioData.goal}
        />
        <Contact contact={portfolioData.contact} />
      </main>
      <Footer name={portfolioData.name} />
    </>
  );
}
