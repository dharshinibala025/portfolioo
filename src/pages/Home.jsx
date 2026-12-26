import HeroSection from '../components/HeroSection';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';

const Home = () => (
  <div className="w-full bg-[#F5F5F3]">
    <section id="home" className="w-full">
      <HeroSection />
    </section>

    <section id="about" className="w-full">
      <About />
    </section>

    <div className="section-shell space-y-24 lg:space-y-32 py-20 lg:py-28">
      <section id="projects" className="w-full">
        <Projects />
      </section>

      <section id="skills" className="w-full pt-20 lg:pt-24 border-t border-[#D8D8D5]">
        <Skills />
      </section>

      <section id="contact" className="w-full pt-20 lg:pt-24 border-t border-[#D8D8D5]">
        <Contact />
      </section>
    </div>
  </div>
);

export default Home;
