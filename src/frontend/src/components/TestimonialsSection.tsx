import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "../backend.d";
import { useGetTestimonials } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    author: "Marcus Weber",
    role: "CTO",
    company: "FinTech GmbH",
    rating: BigInt(5),
    avatar: "MW",
    quote:
      "Alex delivered an exceptional trading dashboard that exceeded our expectations. The code quality was outstanding, and he was always responsive and professional. We'll definitely work together again.",
  },
  {
    author: "Sarah Mitchell",
    role: "Product Manager",
    company: "HealthTech US",
    rating: BigInt(5),
    avatar: "SM",
    quote:
      "Working with Alex was a game-changer for our telemedicine platform. He understood our complex requirements quickly and delivered a scalable, secure solution within budget and on time.",
  },
  {
    author: "Arnav Sharma",
    role: "Founder",
    company: "EdStartup India",
    rating: BigInt(5),
    avatar: "AS",
    quote:
      "Alex built our entire LMS from scratch. His technical expertise in both frontend and backend saved us significant hiring costs. The platform handles 10,000 concurrent students flawlessly.",
  },
  {
    author: "Claire Dubois",
    role: "CEO",
    company: "RetailX France",
    rating: BigInt(5),
    avatar: "CD",
    quote:
      "Our e-commerce platform revenue increased by 40% after Alex's performance optimizations. His attention to UX details and loading speed made a real business impact. Highly recommended.",
  },
  {
    author: "James Okonkwo",
    role: "Lead Developer",
    company: "AgriTech Nigeria",
    rating: BigInt(5),
    avatar: "JO",
    quote:
      "Alex joined our team as a contractor and immediately made an impact. He refactored our legacy codebase, set up CI/CD, and mentored our junior developers. A true professional.",
  },
];

function StarRating({ rating }: { rating: bigint }) {
  const stars = Number(rating);
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating: ${stars} out of 5`}
    >
      {(["s1", "s2", "s3", "s4", "s5"] as const).map((id, i) => (
        <span
          key={id}
          className={i < stars ? "star-filled" : "star-empty"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

function AvatarCircle({
  initials,
  size = "md",
}: { initials: string; size?: "sm" | "md" }) {
  const sizeClass = size === "sm" ? "w-8 h-8 text-xs" : "w-12 h-12 text-sm";
  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-display font-black text-white flex-shrink-0`}
      style={{
        background: "linear-gradient(135deg, var(--grad-from), var(--grad-to))",
      }}
    >
      {initials}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  isActive,
}: {
  testimonial: Testimonial;
  isActive: boolean;
}) {
  return (
    <div
      className={`glass-card flex flex-col gap-4 h-full transition-all duration-500 ${
        isActive ? "opacity-100" : "opacity-40 scale-95"
      }`}
    >
      {/* Quote mark */}
      <div
        className="gradient-text font-display font-black text-5xl leading-none -mb-2 select-none"
        aria-hidden="true"
      >
        "
      </div>

      <StarRating rating={testimonial.rating} />

      <p className="text-foreground/80 font-body text-sm leading-relaxed flex-1 italic">
        "{testimonial.quote}"
      </p>

      <div className="flex items-center gap-3 pt-2 border-t border-white/8">
        <AvatarCircle
          initials={
            testimonial.avatar || testimonial.author.slice(0, 2).toUpperCase()
          }
        />
        <div>
          <p className="font-display font-bold text-sm text-foreground">
            {testimonial.author}
          </p>
          <p className="text-xs font-body text-foreground/50">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const { data: testimonials } = useGetTestimonials();
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useScrollReveal(0.1);

  const displayTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;

  const total = displayTestimonials.length;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  // Auto-slide
  useEffect(() => {
    if (isHovered) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(next, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovered, next]);

  // Visible items: 3 on desktop, 1 on mobile
  const getVisibleIndices = () => {
    return [(current - 1 + total) % total, current, (current + 1) % total];
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* BG glow */}
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none opacity-10"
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
            Social Proof
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground inline-block">
            <span className="section-heading">Client Testimonials</span>
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Desktop: 3 cards */}
          <div className="hidden md:grid grid-cols-3 gap-5">
            {visibleIndices.map((idx, position) => (
              <TestimonialCard
                key={idx}
                testimonial={displayTestimonials[idx]}
                isActive={position === 1}
              />
            ))}
          </div>

          {/* Mobile: 1 card */}
          <div className="md:hidden">
            <TestimonialCard
              testimonial={displayTestimonials[current]}
              isActive={true}
            />
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center justify-between absolute -left-4 -right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="pointer-events-auto w-10 h-10 glass rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-all shadow-lg"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="pointer-events-auto w-10 h-10 glass rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-all shadow-lg"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Navigation dots */}
        <div
          className="flex justify-center gap-2 mt-8"
          role="tablist"
          aria-label="Testimonials navigation"
        >
          {displayTestimonials.map((t, i) => (
            <button
              type="button"
              key={t.author}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 opacity-100"
                  : "w-1.5 opacity-30 hover:opacity-60"
              }`}
              style={{
                background:
                  i === current
                    ? "linear-gradient(90deg, var(--grad-from), var(--grad-to))"
                    : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
