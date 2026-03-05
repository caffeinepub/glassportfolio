import { ExternalLink, Github, Loader2, X } from "lucide-react";
import { useState } from "react";
import type { Project } from "../backend.d";
import { useGetProjects } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

const FALLBACK_PROJECTS: Project[] = [
  {
    title: "ShopSphere E-Commerce Platform",
    featured: true,
    description:
      "A full-featured e-commerce platform with real-time inventory, Stripe payments, admin dashboard, and advanced product filtering. Built for a European retail client scaling to 50k+ daily users.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: ["React", "Node.js", "MongoDB", "Redis", "Stripe", "AWS S3"],
  },
  {
    title: "TaskFlow Project Management",
    featured: true,
    description:
      "A Jira-inspired project management tool with real-time collaboration using Socket.io, drag-and-drop kanban boards, time tracking, and Slack integration.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: [
      "React",
      "TypeScript",
      "Express",
      "MongoDB",
      "Socket.io",
      "JWT",
    ],
  },
  {
    title: "CryptoWatch Analytics Dashboard",
    featured: false,
    description:
      "A real-time cryptocurrency analytics platform aggregating data from 12 exchanges, featuring interactive charts, portfolio tracking, and price alert notifications.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "WebSocket", "Recharts"],
  },
  {
    title: "MediConnect Telemedicine App",
    featured: true,
    description:
      "A HIPAA-compliant telemedicine platform connecting patients with doctors globally. Features video consultations, e-prescriptions, appointment scheduling, and insurance claims.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: ["React", "Node.js", "MongoDB", "WebRTC", "Twilio", "AWS"],
  },
  {
    title: "RestaurantOS — POS System",
    featured: false,
    description:
      "A complete point-of-sale and restaurant management system with table management, kitchen display, inventory tracking, and multi-location support.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: ["React", "Express", "PostgreSQL", "Socket.io", "GraphQL"],
  },
  {
    title: "LMS — Learning Management System",
    featured: false,
    description:
      "An enterprise learning platform with course authoring, video hosting, quizzes, certificates, progress tracking, and corporate training reports.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    techStack: ["React", "Node.js", "MongoDB", "FFmpeg", "AWS CloudFront"],
  },
];

function SkeletonCard() {
  return (
    <div className="glass-card animate-shimmer">
      <div className="h-1 rounded-full bg-white/10 mb-4" />
      <div className="h-5 bg-white/10 rounded mb-2 w-3/4" />
      <div className="h-3 bg-white/10 rounded mb-1.5 w-full" />
      <div className="h-3 bg-white/10 rounded mb-1.5 w-5/6" />
      <div className="h-3 bg-white/10 rounded mb-6 w-4/6" />
      <div className="flex gap-2 mb-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-5 w-16 bg-white/10 rounded-full" />
        ))}
      </div>
      <div className="flex gap-2">
        <div className="h-8 flex-1 bg-white/10 rounded-lg" />
        <div className="h-8 flex-1 bg-white/10 rounded-lg" />
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent w-full h-full max-w-none m-0"
      aria-label={project.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      />

      {/* Modal */}
      <div className="relative glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10">
        {/* Gradient accent top */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
          style={{
            background:
              "linear-gradient(90deg, var(--grad-from), var(--grad-to))",
          }}
        />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 glass rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
        >
          <X size={14} />
        </button>

        <div className="pt-2">
          {/* Featured badge */}
          {project.featured && (
            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold gradient-text mb-3">
              ★ Featured Project
            </span>
          )}

          <h3 className="font-display font-black text-2xl text-foreground mb-3">
            {project.title}
          </h3>

          <p className="text-foreground/70 font-body text-base leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-primary flex-1 py-2.5 rounded-xl text-sm font-body font-semibold flex items-center justify-center gap-2"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-outline flex-1 py-2.5 rounded-xl text-sm font-body font-semibold flex items-center justify-center gap-2"
            >
              <Github size={14} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function ProjectCard({
  project,
  onClick,
  delay,
}: {
  project: Project;
  onClick: () => void;
  delay: number;
}) {
  const ref = useScrollReveal(0.1);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button
        type="button"
        className="project-card glass-card h-full flex flex-col cursor-pointer w-full text-left"
        onClick={onClick}
        aria-label={`View ${project.title} details`}
      >
        {/* Gradient top accent */}
        <div
          className="h-1 rounded-full mb-4 -mx-6 -mt-6 rounded-t-2xl"
          style={{
            background:
              "linear-gradient(90deg, var(--grad-from), var(--grad-to))",
          }}
        />

        {/* Featured badge */}
        {project.featured && (
          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold gradient-text mb-2">
            ★ Featured
          </span>
        )}

        <h3 className="font-display font-bold text-lg text-foreground mb-2 leading-tight">
          {project.title}
        </h3>

        <p className="text-foreground/60 text-sm font-body leading-relaxed mb-4 line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-pill text-xs">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="tech-pill text-xs text-foreground/40">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-glass-primary flex-1 py-2 rounded-lg text-xs font-body font-semibold flex items-center justify-center gap-1.5"
          >
            <ExternalLink size={11} />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-glass-outline flex-1 py-2 rounded-lg text-xs font-body font-semibold flex items-center justify-center gap-1.5"
          >
            <Github size={11} />
            GitHub
          </a>
        </div>
      </button>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { data: projects, isLoading } = useGetProjects();
  const sectionRef = useScrollReveal(0.1);

  const displayProjects =
    projects && projects.length > 0 ? projects : FALLBACK_PROJECTS;

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      {/* BG glow */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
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
          className="reveal mb-12"
        >
          <p className="text-sm font-mono uppercase tracking-widest gradient-text mb-2">
            Portfolio
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
            <span className="section-heading">Featured Projects</span>
          </h2>
          <p className="mt-6 text-foreground/60 font-body text-base max-w-2xl">
            A selection of real-world applications I've built for international
            clients. Click any card to see full details.
          </p>
        </div>

        {/* Projects grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"] as const).map((id) => (
              <SkeletonCard key={id} />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                onClick={() => setSelectedProject(project)}
                delay={i * 80}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
