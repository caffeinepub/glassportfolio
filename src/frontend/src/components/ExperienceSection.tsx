import { useEffect, useRef } from "react";
import type { Experience } from "../backend.d";
import { useGetExperiences } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

const FALLBACK_EXPERIENCES: Experience[] = [
  {
    role: "Senior Full Stack Developer",
    company: "TechNova Solutions",
    startDate: "2022-01",
    endDate: undefined,
    description:
      "Leading a team of 4 developers to build scalable SaaS platforms for European clients. Architected microservices infrastructure reducing API response time by 60%. Mentoring junior developers and conducting technical interviews.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "AWS",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "GlobalApp Studio",
    startDate: "2020-03",
    endDate: "2021-12",
    description:
      "Developed and maintained 8+ client projects simultaneously. Built a real-time collaboration platform used by 20,000+ users. Implemented CI/CD pipelines that reduced deployment time by 45%.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Redis",
      "AWS",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "DigiForge Agency",
    startDate: "2019-06",
    endDate: "2020-02",
    description:
      "Built custom e-commerce and CMS solutions for small businesses. Integrated payment gateways (Stripe, PayPal), implemented SEO optimizations, and developed mobile-responsive UIs.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Next.js"],
  },
  {
    role: "Junior Web Developer",
    company: "StartupLab Inc.",
    startDate: "2018-09",
    endDate: "2019-05",
    description:
      "Started career building REST APIs and React frontends. Gained hands-on experience with agile development, code reviews, and production deployments. Contributed to a product used by 5,000+ daily active users.",
    technologies: ["JavaScript", "React", "Node.js", "MySQL", "Git"],
  },
];

function formatDateRange(start: string, end?: string): string {
  const opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short" };
  const startDate = new Date(`${start}-01`).toLocaleDateString("en-US", opts);
  const endDate = end
    ? new Date(`${end}-01`).toLocaleDateString("en-US", opts)
    : "Present";
  return `${startDate} — ${endDate}`;
}

function TimelineItem({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("revealed");
          }, index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  const isCurrent = !experience.endDate;

  return (
    <div className="relative flex items-start gap-0">
      {/* Left column — desktop only */}
      <div className="hidden lg:flex flex-col items-end w-[45%] pr-8">
        {isLeft && (
          <div ref={ref} className="reveal-left glass-card w-full">
            <CardContent experience={experience} isCurrent={isCurrent} />
          </div>
        )}
      </div>

      {/* Center — timeline node */}
      <div className="flex flex-col items-center flex-shrink-0 z-10 mt-1">
        <div className="timeline-node" />
      </div>

      {/* Right column */}
      <div className="flex flex-col w-full lg:w-[45%] pl-8">
        {/* Mobile: always show here */}
        <div className="lg:hidden">
          <div ref={ref} className="reveal glass-card w-full">
            <CardContent experience={experience} isCurrent={isCurrent} />
          </div>
        </div>

        {/* Desktop: only odd items on right */}
        {!isLeft && (
          <div
            ref={ref}
            className="hidden lg:block reveal-right glass-card w-full"
          >
            <CardContent experience={experience} isCurrent={isCurrent} />
          </div>
        )}
      </div>
    </div>
  );
}

function CardContent({
  experience,
  isCurrent,
}: {
  experience: Experience;
  isCurrent: boolean;
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h3 className="font-display font-bold text-base text-foreground leading-tight">
            {experience.role}
          </h3>
          <p className="gradient-text text-sm font-semibold font-body">
            {experience.company}
          </p>
        </div>
        {isCurrent && (
          <span className="flex-shrink-0 flex items-center gap-1 bg-green-500/15 border border-green-500/30 text-green-400 text-xs px-2 py-0.5 rounded-full font-mono">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Current
          </span>
        )}
      </div>

      <p className="text-xs font-mono text-foreground/40 mb-3">
        {formatDateRange(experience.startDate, experience.endDate)}
      </p>

      <p className="text-sm font-body text-foreground/70 leading-relaxed mb-4">
        {experience.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {experience.technologies.map((tech) => (
          <span key={tech} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>
    </>
  );
}

export default function ExperienceSection() {
  const { data: experiences } = useGetExperiences();
  const sectionRef = useScrollReveal(0.1);

  const displayExperiences =
    experiences && experiences.length > 0 ? experiences : FALLBACK_EXPERIENCES;

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* BG */}
      <div
        className="absolute right-0 top-1/4 w-80 h-80 rounded-full pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(circle, var(--palette-accent) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="reveal mb-16 text-center"
        >
          <p className="text-sm font-mono uppercase tracking-widest gradient-text mb-2">
            Career
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground inline-block">
            <span className="section-heading">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-[calc(50%-1px)] hidden lg:block top-0 bottom-0 timeline-line"
            aria-hidden="true"
          />
          {/* Mobile line */}
          <div
            className="absolute left-[13px] top-0 bottom-0 w-0.5 timeline-line lg:hidden"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {displayExperiences.map((exp, i) => (
              <TimelineItem
                key={`${exp.company}-${exp.startDate}`}
                experience={exp}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
