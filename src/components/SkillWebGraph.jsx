import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  skills as languageSkills,
  frameworks as frameworkSkills,
  databases as databaseSkills,
  tools as toolSkills,
  aiSkills,
} from '../data/content';
import {
  LayoutGrid,
  Sparkles,
  Code2,
  Layers,
  Database,
  Wrench,
  Brain,
  CheckCircle2,
  RotateCw,
  Search,
  Terminal,
} from 'lucide-react';

const SkillCard3D = ({ skill, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const Icon = skill.icon || Brain;

  return (
    <div
      className="perspective-1000 h-[255px] w-full cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsFlipped(!isFlipped);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${skill.name}, ${skill.proficiency}. Flip for details.`}
      aria-pressed={isFlipped}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
        className={`relative w-full h-full duration-700 transform-style-3d transition-transform ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className="absolute inset-0 rounded-2xl border border-[#D8D8D5] bg-[#FFFFFF] p-5 flex flex-col justify-between backface-hidden transition-colors duration-300 group-hover:border-[#F04432]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#111111] text-[#F04432]">
                <Icon className="w-6 h-6" />
              </div>
              <span className="rounded-full border border-[#D8D8D5] bg-[#F5F5F3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111111]">
                {skill.proficiency || 'Proficient'}
              </span>
            </div>

            <h4 className="font-display text-lg font-bold text-[#111111] group-hover:text-[#F04432] transition-colors">
              {skill.name}
            </h4>

            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#777777]">
              <Terminal className="w-3.5 h-3.5 shrink-0 text-[#F04432]" />
              <span className="truncate">{skill.usedIn}</span>
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#D8D8D5]">
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-[#777777]">Proficiency</span>
              <span className="font-display font-bold text-[#111111]">{skill.level || 85}%</span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-[#D8D8D5] overflow-hidden">
              <motion.div
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{ width: `${skill.level || 85}%` }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="h-full rounded-full bg-[#F04432]"
              />
            </div>

            <div className="flex items-center justify-end gap-1 pt-0.5 text-[10px] font-medium text-[#777777] group-hover:text-[#F04432] transition-colors">
              <span>Flip for details</span>
              <RotateCw className="w-3 h-3" />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 rounded-2xl border border-[#111111] bg-[#111111] text-[#FFFFFF] p-5 flex flex-col justify-between backface-hidden rotate-y-180">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-[#FFFFFF]/15 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F04432] text-[#FFFFFF]">
                  <Icon className="w-4 h-4" />
                </div>
                <h5 className="font-display text-sm font-bold">{skill.name}</h5>
              </div>
              <span className="rounded-full border border-[#FFFFFF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#FFFFFF]/70">
                {skill.catName}
              </span>
            </div>

            <div className="mb-3">
              <span className="block mb-1 text-[10px] font-bold uppercase tracking-wider text-[#F04432]">
                Applied Experience
              </span>
              <p className="text-xs text-[#FFFFFF]/80 leading-relaxed">{skill.usedIn}</p>
            </div>

            {skill.highlights && skill.highlights.length > 0 && (
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]/50">
                  Key Capabilities
                </span>
                {skill.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-1.5 text-[11px] text-[#FFFFFF]/80">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#F04432]" />
                    <span className="leading-tight">{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#FFFFFF]/15 flex items-center justify-between text-[11px]">
            <span className="font-display font-bold text-[#F04432]">Level: {skill.level}%</span>
            <span className="flex items-center gap-1 text-[#FFFFFF]/60">
              Flip Back <RotateCw className="w-3 h-3" />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const SkillWebGraph = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allSkills = useMemo(
    () => [
      ...languageSkills.map((s) => ({ ...s, catId: 'languages', catName: 'Languages' })),
      ...frameworkSkills.map((s) => ({ ...s, catId: 'frameworks', catName: 'Frameworks & Web' })),
      ...databaseSkills.map((s) => ({ ...s, catId: 'databases', catName: 'Databases' })),
      ...toolSkills.map((s) => ({ ...s, catId: 'tools', catName: 'Tools & Workflow' })),
      ...aiSkills.map((s) => ({ ...s, catId: 'ai', catName: 'AI & LLMs', icon: Brain })),
    ],
    []
  );

  const categories = [
    { id: 'all', label: 'All Stack', icon: LayoutGrid, count: allSkills.length },
    { id: 'languages', label: 'Languages', icon: Code2, count: languageSkills.length },
    { id: 'frameworks', label: 'Frameworks', icon: Layers, count: frameworkSkills.length },
    { id: 'databases', label: 'Databases', icon: Database, count: databaseSkills.length },
    { id: 'tools', label: 'Tools', icon: Wrench, count: toolSkills.length },
    { id: 'ai', label: 'AI Specialization', icon: Brain, count: aiSkills.length },
  ];

  const filteredSkills = useMemo(
    () =>
      allSkills.filter((s) => {
        const matchesCategory = activeTab === 'all' || s.catId === activeTab;
        const matchesSearch =
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.usedIn.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    [activeTab, searchQuery, allSkills]
  );

  return (
    <div className="w-full space-y-8 my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#D8D8D5] bg-[#FFFFFF] p-3">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0 w-full md:w-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'text-[#777777] hover:bg-[#F5F5F3] hover:text-[#111111]'
                }`}
                aria-pressed={isActive}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F04432]' : ''}`} />
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive ? 'bg-[#F04432] text-[#FFFFFF]' : 'bg-[#F5F5F3] text-[#777777]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-60 shrink-0">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777777]" />
          <input
            type="text"
            placeholder="Search skill or tool..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search skills"
            className="w-full rounded-xl border border-[#D8D8D5] bg-[#F5F5F3]/60 pl-9 pr-4 py-2 text-xs text-[#111111] placeholder-[#777777] focus:border-[#F04432] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill, index) => (
              <SkillCard3D key={skill.name} skill={skill} index={index} />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-[#D8D8D5] bg-[#FFFFFF] py-12 text-center">
              <p className="text-sm text-[#777777]">
                No matching skills found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="mt-3 rounded-lg border border-[#111111] bg-[#111111] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#F04432] hover:border-[#F04432] transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="rounded-3xl bg-[#111111] text-[#FFFFFF] p-7 sm:p-9 border border-[#111111]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
              <Sparkles className="w-3.5 h-3.5 text-[#F04432]" />
              <span>Featured AI Specialization</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Generative AI &amp; Prompt Engineering
            </h3>
            <p className="text-xs sm:text-sm text-[#FFFFFF]/70 leading-relaxed">
              Certified by <span className="font-semibold text-[#FFFFFF]">AICTE EduSkills</span> &amp;{' '}
              <span className="font-semibold text-[#FFFFFF]">Infosys Springboard</span>. Skilled in
              constructing LLM-driven query pipelines, prompt engineering, and intelligent chatbots.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 w-full md:w-auto">
            {['AICTE Gen AI Virtual Internship', 'Infosys Gen AI for All'].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-[#FFFFFF]/20 px-4 py-2.5 text-xs text-[#FFFFFF]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F04432] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillWebGraph;
