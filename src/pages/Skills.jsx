import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle2, Rotate3d } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import GsapReveal from '../components/GsapReveal';
import SkillWebGraph from '../components/SkillWebGraph';
import CircularCarousel from '../components/CircularCarousel';
import { createSkillCardTexture } from '../utils/skillCardTextures';
import {
  skills as languageSkills,
  frameworks as frameworkSkills,
  databases as databaseSkills,
  tools as toolSkills,
  aiSkills,
  certificates,
} from '../data/content';

const PRESET_OPTIONS = [
  { id: 'cylinder', label: 'Cylinder' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'wheel', label: 'Wheel' },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();
  const [carouselPreset, setCarouselPreset] = useState('cylinder');

  const carouselItems = useMemo(() => {
    const combined = [
      ...languageSkills.map((s) => ({ ...s, catLabel: 'Language' })),
      ...frameworkSkills.map((s) => ({ ...s, catLabel: 'Framework' })),
      ...databaseSkills.map((s) => ({ ...s, catLabel: 'Database' })),
      ...aiSkills.map((s) => ({ ...s, catLabel: 'AI & LLMs' })),
      ...toolSkills.slice(0, 4).map((s) => ({ ...s, catLabel: 'Tool' })),
    ];

    return combined.map((skill, idx) => ({
      src: createSkillCardTexture(skill, idx),
      alt: `${skill.name} — ${skill.usedIn}`,
      title: skill.name,
      subtitle: `${skill.catLabel} · ${skill.usedIn}`,
    }));
  }, []);

  return (
    <section className="pb-6">
      <GsapReveal>
        <PageHeader
          eyebrow="Technical Matrix"
          title="Skills & Credentials"
          description="Interactive technical matrix of backend frameworks, databases, core languages, AI specializations, and verified certifications."
        />
      </GsapReveal>

      <div className="my-8 rounded-3xl border border-[#D8D8D5] bg-[#F5F5F3] p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2 px-1 sm:px-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#F04432]">
              <Rotate3d className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#111111]">
                3D Interactive Skill Ring
              </h3>
              <p className="text-xs text-[#777777]">
                Drag to spin with momentum, hover to pause, or click any card to bring it forward.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 rounded-xl border border-[#D8D8D5] bg-[#FFFFFF] p-1 self-start sm:self-auto">
            {PRESET_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCarouselPreset(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  carouselPreset === opt.id
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'text-[#777777] hover:text-[#111111]'
                }`}
                aria-pressed={carouselPreset === opt.id}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <CircularCarousel
          items={carouselItems}
          preset={carouselPreset}
          intro="rise"
          cardWidth={220}
          aspectRatio={512 / 560}
          gap={25}
          autoplay="drift"
          speed={14}
          direction="left"
          draggable={true}
          momentum={0.6}
          snap={true}
          pauseOnHover={true}
          focusOnClick={true}
          parallax={0.3}
          stretch={0.5}
          depthFade={0.55}
          fadeColor="#F5F5F3"
          innerShade={0.6}
          cornerRadius={14}
          captions={true}
          className="h-[430px] sm:h-[490px]"
        />
      </div>

      <SkillWebGraph />

      <div className="pt-12 mt-12 border-t border-[#D8D8D5]">
        <div className="text-center mb-10">
          <div className="eyebrow-badge mb-4">
            <Award className="w-3.5 h-3.5 text-[#F04432]" />
            <span>Recognized Credentials</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#111111]">
            Certifications &amp; Achievements
          </h3>
          <p className="text-sm text-[#777777] mt-2 max-w-lg mx-auto leading-relaxed">
            Verified technical certifications from AICTE, NPTEL IIT, Infosys Springboard, and
            Bharathidasan University.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-[#D8D8D5] bg-[#FFFFFF] p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#F04432]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="rounded-full bg-[#F04432] px-3 py-1 text-xs font-bold text-[#FFFFFF]">
                    {cert.year}
                  </span>
                  <span className="rounded-lg border border-[#D8D8D5] bg-[#F5F5F3] px-2.5 py-1 text-xs font-medium text-[#111111]">
                    {cert.issuedBy}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-[#111111] mb-2">
                  {cert.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
                  {cert.description}
                </p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#D8D8D5] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                  <CheckCircle2 className="w-4 h-4 text-[#F04432]" />
                  <span>Verified Credential</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                  Certified
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
