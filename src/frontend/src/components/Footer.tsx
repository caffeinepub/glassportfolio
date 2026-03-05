const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 relative overflow-hidden">
      {/* Divider */}
      <div
        className="h-px max-w-7xl mx-auto mb-10 opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--palette-primary), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & copyright */}
          <div className="flex items-center gap-4">
            <span className="font-display font-black text-2xl gradient-text">
              AD
            </span>
            <div>
              <p className="text-sm font-body text-foreground/60">
                © {currentYear} Alex Davidson
              </p>
              <p className="text-xs font-body text-foreground/40">
                Full Stack Developer
              </p>
            </div>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="text-xs font-body text-foreground/50 hover:text-foreground hover:gradient-text transition-all duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Built with caffeine */}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-body text-foreground/40 hover:text-foreground/70 transition-colors"
          >
            <span>Built with</span>
            <span className="text-red-400">♥</span>
            <span className="gradient-text font-semibold">caffeine.ai</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
