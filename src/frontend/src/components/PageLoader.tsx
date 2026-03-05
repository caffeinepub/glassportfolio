import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1200);
    const hideTimer = setTimeout(() => setVisible(false), 1700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "linear-gradient(135deg, var(--palette-bg-from) 0%, var(--palette-bg-to) 100%)",
      }}
      aria-label="Loading..."
    >
      {/* Background orbs */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full animate-float-slow"
          style={{
            width: 400,
            height: 400,
            top: "10%",
            left: "10%",
            background:
              "radial-gradient(circle, var(--palette-glow) 0%, transparent 70%)",
            filter: "blur(60px)",
            opacity: 0.3,
          }}
        />
        <div
          className="absolute rounded-full animate-float-medium"
          style={{
            width: 350,
            height: 350,
            bottom: "10%",
            right: "10%",
            background:
              "radial-gradient(circle, var(--palette-glow) 0%, transparent 70%)",
            filter: "blur(60px)",
            opacity: 0.25,
          }}
        />
      </div>

      {/* Logo + spinner */}
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative">
          {/* Outer spinning ring */}
          <div
            className="absolute -inset-4 rounded-full border-2 border-transparent animate-spin"
            style={{
              borderTopColor: "var(--palette-primary)",
              borderRightColor: "var(--palette-accent)",
              animationDuration: "1s",
            }}
            aria-hidden="true"
          />
          {/* Logo */}
          <div className="w-20 h-20 glass rounded-2xl flex items-center justify-center animate-pulse-glow">
            <span className="font-display font-black text-3xl gradient-text">
              AD
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="font-display font-bold text-base gradient-text">
            Alex Davidson
          </p>
          <p className="font-body text-xs text-foreground/40 font-light">
            Full Stack Developer
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-32 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--grad-from), var(--grad-to))",
              animation: "loadBar 1.2s ease-out forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
