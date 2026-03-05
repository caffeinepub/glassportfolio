import { useEffect, useRef, useState } from "react";
import type { Skill } from "../backend.d";
import { useGetSkills } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

type Category = "Frontend" | "Backend" | "Database" | "Tools";

const FALLBACK_SKILLS: Record<
  Category,
  { name: string; proficiency: number }[]
> = {
  Frontend: [
    { name: "React", proficiency: 95 },
    { name: "Next.js", proficiency: 88 },
    { name: "TypeScript", proficiency: 90 },
    { name: "Tailwind CSS", proficiency: 92 },
    { name: "Redux", proficiency: 85 },
  ],
  Backend: [
    { name: "Node.js", proficiency: 92 },
    { name: "Express.js", proficiency: 90 },
    { name: "REST APIs", proficiency: 95 },
    { name: "GraphQL", proficiency: 80 },
    { name: "Socket.io", proficiency: 75 },
  ],
  Database: [
    { name: "MongoDB", proficiency: 90 },
    { name: "PostgreSQL", proficiency: 82 },
    { name: "Redis", proficiency: 78 },
    { name: "Firebase", proficiency: 80 },
  ],
  Tools: [
    { name: "Git", proficiency: 95 },
    { name: "Docker", proficiency: 80 },
    { name: "AWS", proficiency: 75 },
    { name: "Figma", proficiency: 85 },
    { name: "Jest", proficiency: 82 },
  ],
};

const CATEGORIES: Category[] = ["Frontend", "Backend", "Database", "Tools"];

function SkillBar({
  name,
  proficiency,
  delay,
}: { name: string; proficiency: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setTimeout(() => {
            setAnimated(true);
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animated, delay]);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    if (animated) {
      fill.style.width = `${proficiency}%`;
    } else {
      fill.style.width = "0%";
    }
  }, [animated, proficiency]);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-body font-medium text-foreground/80">
          {name}
        </span>
        <span className="text-xs font-mono gradient-text font-bold">
          {proficiency}%
        </span>
      </div>
      <div className="skill-bar-track">
        <div ref={fillRef} className="skill-bar-fill" />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("Frontend");
  const sectionRef = useScrollReveal(0.1);
  const { data: backendSkills } = useGetSkills();

  // Build skill map from backend or use fallback
  const skillsByCategory: Record<
    Category,
    { name: string; proficiency: number }[]
  > = {
    Frontend: [],
    Backend: [],
    Database: [],
    Tools: [],
  };

  if (backendSkills && backendSkills.length > 0) {
    for (const skill of backendSkills) {
      const cat = (skill as Skill).category as Category;
      if (cat in skillsByCategory) {
        skillsByCategory[cat].push({
          name: (skill as Skill).name,
          proficiency: Number((skill as Skill).proficiency),
        });
      }
    }
    // Fill empty categories with fallbacks
    for (const cat of CATEGORIES) {
      if (skillsByCategory[cat].length === 0) {
        skillsByCategory[cat] = FALLBACK_SKILLS[cat];
      }
    }
  } else {
    for (const cat of CATEGORIES) {
      skillsByCategory[cat] = FALLBACK_SKILLS[cat];
    }
  }

  const currentSkills = skillsByCategory[activeCategory];

  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      {/* Background orb */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(circle, var(--palette-primary) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="reveal mb-12 text-center"
        >
          <p className="text-sm font-mono uppercase tracking-widest gradient-text mb-2">
            Expertise
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground inline-block">
            <span className="section-heading">Technical Skills</span>
          </h2>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-body font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                activeCategory === cat
                  ? "btn-glass-primary text-white"
                  : "glass text-foreground/70 hover:text-foreground hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Skill bars */}
          <div className="glass-card space-y-5">
            <h3 className="font-display font-bold text-lg gradient-text mb-6">
              {activeCategory} Skills
            </h3>
            {currentSkills.map((skill, i) => (
              <SkillBar
                key={`${activeCategory}-${skill.name}`}
                name={skill.name}
                proficiency={skill.proficiency}
                delay={i * 100}
              />
            ))}
          </div>

          {/* Tech pills visual */}
          <div className="glass-card">
            <h3 className="font-display font-bold text-lg gradient-text mb-6">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {currentSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="glass rounded-xl px-4 py-3 flex flex-col items-center gap-1.5 hover:scale-105 transition-transform duration-200 cursor-default group min-w-20"
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--grad-from), var(--grad-to))",
                      color: "white",
                    }}
                  >
                    {skill.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-body font-medium text-foreground/80 text-center leading-tight">
                    {skill.name}
                  </span>
                  <div
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: "100%",
                      background:
                        "linear-gradient(90deg, var(--grad-from), var(--grad-to))",
                      opacity: skill.proficiency / 100,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 flex items-center gap-3 text-xs font-body text-foreground/50">
              <div className="h-px flex-1 bg-white/10" />
              <span>
                {currentSkills.length} skills in {activeCategory}
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
