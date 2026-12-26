import PageHeader from '../components/PageHeader';
import { projects } from '../data/content';
import AccordionGallery from '../components/AccordionGallery';
import GsapReveal from '../components/GsapReveal';

const Projects = () => (
  <section id="projects" className="py-4">
    <GsapReveal>
      <PageHeader
        eyebrow="Featured Engineering"
        title="Selected Projects"
        description="Explore my AI-powered chatbots, health trackers, hostel management platforms, and habit tracking applications."
      />
    </GsapReveal>

    <div className="mt-8">
      <AccordionGallery
        items={projects}
        defaultIndex={0}
        expandRatio={0.52}
        trigger="hover"
        accentColor="#F04432"
        overlayColor="#111111"
        textColor="#FFFFFF"
        grayscale={true}
        showLabels={true}
        duration={0.6}
        ease="power3.out"
        parallax={0.5}
        tilt={8}
        stagger={0.06}
        height={460}
        gap={12}
        radius={16}
        orientation="horizontal"
      />
    </div>
  </section>
);

export default Projects;
