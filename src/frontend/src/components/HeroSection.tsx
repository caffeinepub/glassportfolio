import { ArrowDown, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const TYPING_STRINGS = [
  "Full Stack Developer",
  "MERN Stack Expert",
  "React Specialist",
  "Node.js Engineer",
  "Problem Solver",
];

const TYPING_SPEED = 80;
const ERASE_SPEED = 45;
const PAUSE_MS = 1800;

export default function HeroSection() {
  const [typedText, setTypedText] = useState("");
  const [stringIdx, setStringIdx] = useState(0);
  const [isErasing, setIsErasing] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  // Typing effect
  useEffect(() => {
    const current = TYPING_STRINGS[stringIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isErasing) {
      if (typedText.length < current.length) {
        timeout = setTimeout(() => {
          setTypedText(current.slice(0, typedText.length + 1));
        }, TYPING_SPEED);
      } else {
        timeout = setTimeout(() => setIsErasing(true), PAUSE_MS);
      }
    } else {
      if (typedText.length > 0) {
        timeout = setTimeout(() => {
          setTypedText(typedText.slice(0, -1));
        }, ERASE_SPEED);
      } else {
        setIsErasing(false);
        setStringIdx((prev) => (prev + 1) % TYPING_STRINGS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [typedText, isErasing, stringIdx]);

  // Cursor glow
  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Hero background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, var(--palette-bg-from) 0%, transparent 50%, var(--palette-bg-to) 100%)",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Floating blurred orbs */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full animate-float-slow"
          style={{
            width: 500,
            height: 500,
            top: "-10%",
            left: "-5%",
            background:
              "radial-gradient(circle, var(--palette-glow-strong) 0%, transparent 70%)",
            filter: "blur(60px)",
            opacity: 0.35,
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute rounded-full animate-float-medium"
          style={{
            width: 400,
            height: 400,
            top: "20%",
            right: "-8%",
            background:
              "radial-gradient(circle, var(--palette-glow) 0%, transparent 70%)",
            filter: "blur(50px)",
            opacity: 0.3,
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute rounded-full animate-float-slow"
          style={{
            width: 300,
            height: 300,
            bottom: "15%",
            left: "15%",
            background:
              "radial-gradient(circle, var(--palette-glow) 0%, transparent 70%)",
            filter: "blur(40px)",
            opacity: 0.25,
            animationDelay: "4s",
          }}
        />
        <div
          className="absolute rounded-full animate-float-medium"
          style={{
            width: 250,
            height: 250,
            bottom: "10%",
            right: "20%",
            background:
              "radial-gradient(circle, var(--palette-glow-strong) 0%, transparent 70%)",
            filter: "blur(35px)",
            opacity: 0.2,
            animationDelay: "1s",
          }}
        />
        {/* Geometric grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(var(--palette-primary) 1px, transparent 1px), linear-gradient(90deg, var(--palette-primary) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Cursor glow */}
      <div
        className="fixed pointer-events-none z-50 transition-opacity duration-300"
        style={{
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, var(--palette-glow) 0%, transparent 70%)",
          borderRadius: "50%",
          opacity: 0.15,
          filter: "blur(20px)",
        }}
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Available badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-foreground/70">Available for new projects</span>
        </div>

        {/* Main heading */}
        <h1 className="font-display font-black leading-[0.95] mb-8 tracking-tight">
          {/* Label line — intentionally light and small */}
          <span className="block text-lg sm:text-xl md:text-2xl font-medium text-foreground/40 tracking-[0.2em] uppercase font-mono mb-3">
            Hi, I&apos;m
          </span>
          {/* Name — full visual dominance */}
          <span className="hero-name-gradient block text-5xl sm:text-7xl md:text-8xl lg:text-[clamp(4rem,9vw,7rem)] tracking-[-0.02em]">
            Alex Davidson
          </span>
        </h1>

        {/* Typing subtitle */}
        <div className="flex items-center justify-center gap-0 mb-8 h-9 sm:h-11">
          <span className="font-body text-lg sm:text-xl md:text-2xl text-foreground/65 font-light tracking-wide">
            {typedText}
          </span>
          <span className="animate-blink-cursor font-body text-lg sm:text-xl md:text-2xl font-light ml-0.5 gradient-text">
            |
          </span>
        </div>

        {/* Description */}
        <p className="max-w-xl mx-auto text-foreground/55 text-sm sm:text-base mb-12 leading-relaxed font-body">
          I craft high-performance, scalable web applications for international
          clients. From pixel-perfect UIs to robust backends — I turn ideas into
          powerful digital products.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToProjects}
            className="btn-glass-primary px-8 py-3.5 rounded-full text-base font-semibold font-body inline-flex items-center gap-2"
          >
            <span>View Projects</span>
            <ArrowDown size={16} />
          </button>
          <button
            type="button"
            onClick={scrollToContact}
            className="btn-glass-outline px-8 py-3.5 rounded-full text-base font-semibold font-body"
          >
            Hire Me
          </button>
        </div>

        {/* Tech stack quick badges */}
        <div className="flex items-center justify-center flex-wrap gap-2 mt-12 opacity-60">
          {[
            "React",
            "Node.js",
            "MongoDB",
            "TypeScript",
            "Express",
            "Next.js",
          ].map((tech) => (
            <span
              key={tech}
              className="tech-pill text-foreground/60 border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-foreground/40 hover:text-foreground/80 transition-colors animate-scroll-bounce"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
