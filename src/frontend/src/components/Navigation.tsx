import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { type Palette, useTheme } from "../context/ThemeContext";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

const palettes: { id: Palette; label: string; from: string; to: string }[] = [
  { id: "theme-midnight", label: "Midnight", from: "#06b6d4", to: "#0ea5e9" },
  { id: "theme-purple", label: "Purple", from: "#e879f9", to: "#a855f7" },
  { id: "theme-emerald", label: "Emerald", from: "#2dd4bf", to: "#10b981" },
];

export default function Navigation() {
  const { palette, mode, setPalette, toggleMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-xl" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#hero")}
          className="font-display font-black text-2xl gradient-text select-none tracking-tight focus-visible:outline-none"
          aria-label="Alex Davidson - Home"
        >
          AD
        </button>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-lg transition-all duration-200 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Palette switcher */}
          <div className="flex items-center gap-1.5 glass rounded-full px-3 py-1.5">
            {palettes.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setPalette(p.id)}
                aria-label={`Switch to ${p.label} theme`}
                title={p.label}
                className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  palette === p.id
                    ? "scale-125 ring-2 ring-white/60 ring-offset-1 ring-offset-transparent"
                    : "opacity-60 hover:opacity-100"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                }}
              />
            ))}
          </div>

          {/* Dark/Light toggle */}
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="w-9 h-9 flex items-center justify-center glass rounded-full text-foreground/70 hover:text-foreground transition-all duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Hire Me CTA */}
          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className="btn-glass-primary px-4 py-2 text-sm rounded-full font-semibold"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMode}
            aria-label="Toggle mode"
            className="w-9 h-9 flex items-center justify-center text-foreground/70"
          >
            {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="w-9 h-9 flex items-center justify-center text-foreground"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glass-nav border-t border-white/5">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-2 px-4 pt-3 mt-2 border-t border-white/5">
              <span className="text-xs text-foreground/40 mr-1">Theme:</span>
              {palettes.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setPalette(p.id)}
                  aria-label={p.label}
                  className={`w-5 h-5 rounded-full transition-all duration-200 ${
                    palette === p.id
                      ? "scale-125 ring-2 ring-white/60"
                      : "opacity-60"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
