import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Learning from "./sections/Learning.jsx";
import GitHub from "./sections/GitHub.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link mono">
        Aller au contenu principal
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Learning />
        <GitHub />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
