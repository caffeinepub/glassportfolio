import {
  Clock,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Twitter,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { useSubmitContactMessage } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="float-label-group relative">
      <input
        id={id}
        type={type}
        placeholder=" "
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete={type === "email" ? "email" : "off"}
        className="w-full glass rounded-xl px-4 py-3.5 text-sm font-body text-foreground bg-transparent border border-white/10 focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder-transparent"
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

function FloatingTextarea({
  id,
  label,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="float-label-group textarea-group relative">
      <textarea
        id={id}
        placeholder=" "
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        className="w-full glass rounded-xl px-4 py-3.5 text-sm font-body text-foreground bg-transparent border border-white/10 focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder-transparent resize-none"
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com",
    color: "#6b7280",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "#0ea5e9",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    href: "https://x.com",
    color: "#1d9bf0",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:alex@example.com",
    color: "var(--palette-primary)",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const sectionRef = useScrollReveal(0.1);
  const leftRef = useScrollReveal(0.15);
  const rightRef = useScrollReveal(0.15);

  const { mutate: submitMessage, isPending } = useSubmitContactMessage();

  const setField = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    submitMessage(
      {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      },
      {
        onSuccess: () => {
          toast.success("Message sent! I'll get back to you within 24 hours.");
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        onError: () => {
          toast.error(
            "Something went wrong. Please try again or email me directly.",
          );
        },
      },
    );
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-15"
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
            Let's Work Together
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground inline-block">
            <span className="section-heading">Get In Touch</span>
          </h2>
          <p className="mt-6 text-foreground/60 font-body text-base max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Send me a message
            and I'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: contact info */}
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className="reveal lg:col-span-2 space-y-6"
          >
            {/* Info cards */}
            {[
              {
                icon: Mail,
                label: "Email",
                value: "alex@davidson.dev",
                href: "mailto:alex@davidson.dev",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Remote — Available Worldwide",
                href: null,
              },
              {
                icon: Clock,
                label: "Response Time",
                value: "Within 24 hours",
                href: null,
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="glass-card flex items-center gap-4 !py-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--grad-from), var(--grad-to))",
                  }}
                >
                  <Icon size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-mono text-foreground/40 uppercase tracking-wider mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-body text-foreground/80 hover:gradient-text transition-all"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-body text-foreground/80">
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Social icons */}
            <div className="glass-card !py-5">
              <p className="text-xs font-mono text-foreground/40 uppercase tracking-wider mb-4">
                Connect
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 glass rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                    style={{ "--social-color": color } as React.CSSProperties}
                  >
                    <Icon
                      size={16}
                      className="text-foreground/50 group-hover:scale-110 transition-all"
                      style={{ color }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div
              className="glass-card flex items-center gap-3 !py-4"
              style={{ borderColor: "rgba(34, 197, 94, 0.3)" }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-sm font-display font-bold text-green-400">
                  Available for Projects
                </p>
                <p className="text-xs font-body text-foreground/50 mt-0.5">
                  Full-time & freelance contracts
                </p>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className="reveal lg:col-span-3"
            style={{ transitionDelay: "0.15s" }}
          >
            <form onSubmit={handleSubmit} noValidate>
              <div className="glass-card space-y-5">
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  Send a Message
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <FloatingInput
                    id="name"
                    label="Your Name"
                    value={form.name}
                    onChange={setField("name")}
                    required
                  />
                  <FloatingInput
                    id="email"
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={setField("email")}
                    required
                  />
                </div>

                <FloatingInput
                  id="subject"
                  label="Subject"
                  value={form.subject}
                  onChange={setField("subject")}
                  required
                />

                <FloatingTextarea
                  id="message"
                  label="Your Message"
                  value={form.message}
                  onChange={setField("message")}
                  required
                />

                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-glass-primary w-full py-3.5 rounded-xl text-base font-body font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail size={16} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-xs font-body text-foreground/40 text-center">
                  No spam, ever. Your information is kept private.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
