import { useEffect, useRef } from "react";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { value: 50, suffix: "+", label: "Projects Completed" },
  { value: 30, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
];

function StatCard({
  value,
  suffix,
  label,
}: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="glass-card text-center flex-1 min-w-0"
    >
      <p className="font-display font-black text-3xl sm:text-4xl gradient-text mb-1">
        {count}
        {suffix}
      </p>
      <p className="text-foreground/60 text-sm font-body">{label}</p>
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useScrollReveal(0.1);
  const imgRef = useScrollReveal(0.2);
  const textRef = useScrollReveal(0.15);

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      {/* Background decoration */}
      <div
        className="absolute top-1/2 right-0 w-80 h-80 rounded-full pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(circle, var(--palette-primary) 0%, transparent 70%)",
          filter: "blur(80px)",
          transform: "translateY(-50%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="reveal mb-16"
        >
          <p className="text-sm font-mono uppercase tracking-widest gradient-text mb-2">
            Who I Am
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
            <span className="section-heading">About Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Profile image */}
          <div
            ref={imgRef as React.RefObject<HTMLDivElement>}
            className="reveal flex flex-col items-center lg:items-start gap-6"
          >
            <div className="relative">
              {/* Spinning outer ring */}
              <div
                className="absolute -inset-3 rounded-2xl border-2 animate-spin-slow opacity-30"
                style={{
                  borderColor: "var(--palette-primary)",
                  borderStyle: "dashed",
                }}
                aria-hidden="true"
              />
              {/* Glow border card */}
              <div
                className="glass-card p-2 relative overflow-hidden animate-glow-ring"
                style={{ borderRadius: "1.25rem" }}
              >
                <img
                  src="/assets/generated/profile-avatar.dim_400x400.png"
                  alt="Alex Davidson - Full Stack Developer"
                  className="w-56 h-56 sm:w-72 sm:h-72 object-cover rounded-xl"
                  loading="lazy"
                />
                {/* Status badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass rounded-lg px-3 py-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs font-body font-medium text-foreground/80">
                      Open to opportunities
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick info */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              {[
                ["📍", "Remote / Global"],
                ["🌐", "English, Spanish"],
                ["⏰", "UTC-5 (Flexible)"],
              ].map(([icon, text]) => (
                <div
                  key={text}
                  className="flex items-center gap-3 text-sm text-foreground/70 font-body"
                >
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Text content */}
          <div
            ref={textRef as React.RefObject<HTMLDivElement>}
            className="reveal flex flex-col gap-6"
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="space-y-4">
              <p className="text-foreground/80 text-base sm:text-lg leading-relaxed font-body">
                I'm a passionate Full Stack MERN Developer with over 5 years of
                experience crafting elegant, high-performance web applications.
                I specialize in turning complex problems into intuitive digital
                solutions that drive measurable business growth.
              </p>
              <p className="text-foreground/70 text-base leading-relaxed font-body">
                From architecting robust Node.js APIs to building pixel-perfect
                React interfaces, I deliver end-to-end solutions that scale. My
                approach is always client-first — I focus on understanding your
                business goals before writing a single line of code.
              </p>
              <p className="text-foreground/70 text-base leading-relaxed font-body">
                Working with international clients across Europe, North America,
                and Asia, I bring a global perspective paired with meticulous
                attention to detail, clear communication, and reliable delivery
                timelines.
              </p>
            </div>

            {/* Key traits */}
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                "Clean Code",
                "Agile/Scrum",
                "API Design",
                "Performance",
                "Accessibility",
                "DevOps",
              ].map((trait) => (
                <span key={trait} className="tech-pill">
                  {trait}
                </span>
              ))}
            </div>

            {/* Download CV */}
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-glass-primary px-6 py-2.5 rounded-full text-sm font-body font-semibold"
              >
                Get In Touch
              </button>
              <button
                type="button"
                className="btn-glass-outline px-6 py-2.5 rounded-full text-sm font-body font-semibold"
              >
                Download CV
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-col sm:flex-row gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
