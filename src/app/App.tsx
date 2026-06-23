import { useState, useEffect } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import syrentisLogo from "@/imports/Syrentis_logo.png";
import {
  Shield,
  Code2,
  Users,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Mail,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const NAVY = "#0E2B4A";
const GREEN = "#19B87A";
const GREEN_LIGHT = "#E8F8F0";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    id: "cybersecurity",
    Icon: Shield,
    title: "Cybersecurity",
    subtitle: "Protect. Detect. Respond.",
    description:
      "We deliver end-to-end security solutions — from vulnerability assessments and penetration testing to SOC operations and incident response — ensuring your digital assets remain protected against evolving threats.",
    highlights: [
      "Penetration Testing",
      "SOC Operations",
      "Risk Assessment",
      "Compliance & Auditing",
    ],
    image:
      "https://images.unsplash.com/photo-1614064548237-096f735f344f?w=900&h=600&fit=crop&auto=format",
    imageAlt: "Cybersecurity padlock on laptop with network light trails",
  },
  {
    id: "development",
    Icon: Code2,
    title: "Project Development",
    subtitle: "Architect. Build. Deliver.",
    description:
      "From requirements analysis to deployment and maintenance, our engineering teams craft robust, scalable software solutions tailored to your business objectives across web, mobile, and enterprise platforms.",
    highlights: [
      "Custom Software",
      "Web & Mobile Apps",
      "System Integration",
      "DevOps & Cloud",
    ],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=600&fit=crop&auto=format",
    imageAlt: "Software development team collaborating at laptops",
  },
  {
    id: "hr",
    Icon: Users,
    title: "HR Services",
    subtitle: "Source. Place. Grow.",
    description:
      "Our HR consulting practice supports organizations with talent acquisition, workforce planning, and HR process optimization — connecting the right professionals with the right opportunities across the tech sector.",
    highlights: [
      "Talent Acquisition",
      "Workforce Planning",
      "HR Optimization",
      "Executive Search",
    ],
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900&h=600&fit=crop&auto=format",
    imageAlt: "Professional HR team meeting around a conference table",
  },
];

const STATS = [
  { value: "2016", label: "Founded" },
  { value: "20–50", label: "Professionals" },
  { value: "3", label: "Core Practices" },
  { value: "100%", label: "Client Focus" },
];

const WHY_US = [
  {
    title: "Expertise Across Disciplines",
    body: "A rare trifecta — cybersecurity, software engineering, and human capital — under one roof, enabling cohesive strategies that siloed vendors cannot provide.",
  },
  {
    title: "North Africa Footprint",
    body: "Headquartered in Kram ZI, Tunisia, with deep regional knowledge and international delivery standards, bridging local insight with global best practices.",
  },
  {
    title: "Agile & Responsive",
    body: "Our compact team size is a strength: every engagement gets senior-level attention, rapid iteration, and direct communication with decision-makers.",
  },
  {
    title: "Security-First Mindset",
    body: "Whether writing code, sourcing talent, or advising on technology strategy, security is embedded into our methodology from day one.",
  },
];

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ─── Navbar ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/96 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-[72px]">
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center"
          >
            <ImageWithFallback
              src="https://i.ibb.co/Jjy1d1F2/Layer-0-removebg-preview.png"
              alt="Syrentis"
              class="h-16 w-auto object-contain"
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-medium tracking-wide transition-colors hover:opacity-80 ${
                  scrolled ? "text-foreground" : "text-white"
                }`}
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="ml-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
              style={{
                backgroundColor: GREEN,
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Get in Touch
            </button>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`md:hidden p-2 rounded-md transition-colors ${
              scrolled ? "text-foreground" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-border px-6 py-5 flex flex-col gap-4 shadow-lg">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => {
                  setMenuOpen(false);
                  scrollTo(link.href);
                }}
                className="text-left text-base font-medium text-foreground py-1"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                scrollTo("#contact");
              }}
              className="mt-2 px-5 py-3 rounded-lg text-sm font-semibold text-white text-center transition-all hover:brightness-110"
              style={{ backgroundColor: GREEN }}
            >
              Get in Touch
            </button>
          </div>
        )}
      </header>

      {/* ─── Hero ─── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ backgroundColor: NAVY }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Green radial glow */}
        <div
          className="absolute top-0 right-0 w-2/3 h-full pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 85% 25%, ${GREEN}33 0%, transparent 60%)`,
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${NAVY}, transparent)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-24 w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase mb-7 px-3.5 py-1.5 rounded-full border border-white/15 text-white/60"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: GREEN }}
              />
              Est. 2016 · Kram ZI, Tunisia
            </p>
            <h1
              className="text-5xl lg:text-[64px] xl:text-7xl font-bold text-white leading-[1.06] tracking-[-0.02em] mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Securing
              <br />
              <span style={{ color: GREEN }}>Tomorrow.</span>
              <br />
              Building Today.
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-md mb-10">
              Syrentis is a technology and consulting firm specializing in
              cybersecurity, software development, and HR services — delivering
              measurable results across the region since 2016.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("#services")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all hover:brightness-110 active:scale-[0.97]"
                style={{
                  backgroundColor: GREEN,
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                Our Services <ArrowRight size={16} />
              </button>
              <button
                onClick={() => scrollTo("#about")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white border border-white/20 hover:bg-white/10 transition-all"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                About Us
              </button>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-7 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/8 transition-colors"
              >
                <div
                  className="text-4xl lg:text-5xl font-bold text-white mb-1.5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none">
          <div className="w-px h-14 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        </div>
      </section>

      {/* ─── About ─── */}
      <section id="about" className="py-24 lg:py-32 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p
                className="text-xs font-semibold tracking-[0.16em] uppercase mb-4"
                style={{ color: GREEN, fontFamily: "'Outfit', sans-serif" }}
              >
                About Syrentis
              </p>
              <h2
                className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
              >
                A trusted partner
                <br />
                since 2016
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5 text-base">
                Founded in 2016 and headquartered in Kram ZI, Tunisia, Syrentis
                brings together a dedicated team of 20 to 50 professionals
                united by a single mission: to help organizations navigate the
                complexities of modern technology with confidence.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base">
                We operate at the intersection of security, engineering, and
                human capital — three disciplines that, when aligned, create
                lasting competitive advantage for our clients. Our approach is
                always practical, always rigorous, and always centered on your
                outcomes.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Hands-on engagement from senior consultants",
                  "Proven methodologies adapted to each client",
                  "Regional expertise with international standards",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0"
                      style={{ color: GREEN }}
                    />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=800&h=600&fit=crop&auto=format"
                  alt="Syrentis team collaborating in a modern tech office"
                  className="w-full h-full object-cover"
                />
                {/* Tonal overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `linear-gradient(135deg, ${NAVY} 0%, transparent 60%)`,
                  }}
                />
              </div>
              {/* Floating location badge */}
              <div className="absolute -bottom-5 -left-4 bg-white rounded-2xl shadow-lg px-5 py-4 border border-border flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: GREEN_LIGHT }}
                >
                  <MapPin size={17} style={{ color: GREEN }} />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: NAVY }}
                  >
                    Kram ZI, Tunisia
                  </div>
                  <div className="text-xs text-muted-foreground">
                    North Africa headquarters
                  </div>
                </div>
              </div>
              {/* Green accent bar */}
              <div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl opacity-15"
                style={{ backgroundColor: GREEN }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section id="services" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <p
              className="text-xs font-semibold tracking-[0.16em] uppercase mb-4"
              style={{ color: GREEN, fontFamily: "'Outfit', sans-serif" }}
            >
              Our Expertise
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
            >
              Three practices. One partner.
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Each service line is staffed by specialists — but our value is
              greatest when they work together on your behalf.
            </p>
          </div>

          {/* Service selector tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-1 justify-center">
            {SERVICES.map((svc, i) => {
              const { Icon } = svc;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveService(i)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    backgroundColor:
                      activeService === i ? NAVY : "#ffffff",
                    color:
                      activeService === i ? "#ffffff" : "#5a6a7e",
                    border: `1px solid ${
                      activeService === i ? "transparent" : "rgba(13,45,82,0.1)"
                    }`,
                    boxShadow:
                      activeService === i
                        ? "0 4px 14px rgba(14,43,74,0.2)"
                        : "none",
                  }}
                >
                  <Icon size={14} />
                  {svc.title}
                </button>
              );
            })}
          </div>

          {/* Active service detail */}
          {SERVICES.map((svc, i) => {
            const { Icon } = svc;
            if (i !== activeService) return null;
            return (
              <div
                key={svc.id}
                className="grid lg:grid-cols-2 gap-0 bg-card rounded-3xl overflow-hidden border border-border shadow-sm"
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden bg-muted"
                  style={{ minHeight: 380 }}
                >
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to right, ${NAVY}55 0%, transparent 55%)`,
                    }}
                  />
                </div>
                {/* Content */}
                <div className="p-10 lg:p-14 flex flex-col justify-center">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  >
                    <Icon size={22} style={{ color: GREEN }} />
                  </div>
                  <p
                    className="text-xs font-semibold tracking-[0.14em] uppercase mb-2"
                    style={{ color: GREEN, fontFamily: "'Outfit', sans-serif" }}
                  >
                    {svc.subtitle}
                  </p>
                  <h3
                    className="text-3xl font-bold mb-4"
                    style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm mb-8">
                    {svc.description}
                  </p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {svc.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-1.5 text-sm"
                        style={{ color: NAVY }}
                      >
                        <ChevronRight size={13} style={{ color: GREEN }} />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Service mini-cards */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SERVICES.map((svc, i) => {
              const { Icon } = svc;
              const isActive = i === activeService;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveService(i)}
                  className="relative text-left p-6 rounded-2xl border transition-all"
                  style={{
                    backgroundColor: isActive ? NAVY : "#ffffff",
                    borderColor: isActive ? "transparent" : "rgba(13,45,82,0.1)",
                    boxShadow: isActive
                      ? "0 8px 24px rgba(14,43,74,0.18)"
                      : "none",
                  }}
                >
                  <Icon
                    size={20}
                    className="mb-3"
                    style={{ color: GREEN }}
                  />
                  <h4
                    className="font-semibold text-sm mb-1.5"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      color: isActive ? "#ffffff" : NAVY,
                    }}
                  >
                    {svc.title}
                  </h4>
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{
                      color: isActive ? "rgba(255,255,255,0.55)" : "#717182",
                    }}
                  >
                    {svc.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Why Us ─── */}
      <section id="why-us" className="py-24 lg:py-32 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-2">
              <p
                className="text-xs font-semibold tracking-[0.16em] uppercase mb-4"
                style={{ color: GREEN, fontFamily: "'Outfit', sans-serif" }}
              >
                Why Syrentis
              </p>
              <h2
                className="text-4xl lg:text-5xl font-bold leading-tight mb-6"
                style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
              >
                What sets
                <br />
                us apart
              </h2>
              <div
                className="w-12 h-1 rounded-full"
                style={{ backgroundColor: GREEN }}
              />
              <p className="text-muted-foreground text-sm leading-relaxed mt-6">
                We are not a large corporation. We are a focused team of
                specialists who care deeply about the quality of our work and
                the success of our clients.
              </p>
            </div>

            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
              {WHY_US.map((item, i) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl border border-border hover:shadow-md hover:border-transparent transition-all group"
                  style={{ backgroundColor: "#ffffff" }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-4 text-xs font-bold"
                    style={{
                      backgroundColor: GREEN_LIGHT,
                      color: GREEN,
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    0{i + 1}
                  </div>
                  <h4
                    className="font-semibold text-sm mb-2"
                    style={{ color: NAVY, fontFamily: "'Outfit', sans-serif" }}
                  >
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ backgroundColor: NAVY }}
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${GREEN}22 0%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2
            className="text-3xl lg:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Ready to work with Syrentis?
          </h2>
          <p className="text-white/55 mb-8 text-base">
            Whether you need to harden your security posture, build a product,
            or find your next hire — we are here.
          </p>
          <button
            onClick={() => scrollTo("#contact")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110 active:scale-[0.97]"
            style={{ backgroundColor: GREEN, fontFamily: "'Outfit', sans-serif" }}
          >
            Start a Conversation <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section id="contact" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left info */}
            <div>
              <p
                className="text-xs font-semibold tracking-[0.16em] uppercase mb-4"
                style={{ color: GREEN, fontFamily: "'Outfit', sans-serif" }}
              >
                Contact Us
              </p>
              <h2
                className="text-4xl lg:text-5xl font-bold mb-5 leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
              >
                {"Let's start"}
                <br />a conversation
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-base max-w-md">
                We welcome inquiries for all three of our practice areas. Our
                team typically responds within one business day.
              </p>

              <div className="flex flex-col gap-4">
                <a
                  href="mailto:recrutement@syrentis.pro"
                  className="flex items-center gap-4 p-5 bg-card rounded-2xl border border-border hover:shadow-md hover:border-transparent transition-all group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  >
                    <Mail size={19} style={{ color: GREEN }} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      Email
                    </div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: NAVY }}
                    >
                      recrutement@syrentis.pro
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/company/syrentis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-card rounded-2xl border border-border hover:shadow-md hover:border-transparent transition-all group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"
                        fill={GREEN}
                      />
                      <rect x="2" y="9" width="4" height="12" fill={GREEN} />
                      <circle cx="4" cy="4" r="2" fill={GREEN} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      LinkedIn
                    </div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: NAVY }}
                    >
                      Syrentis on LinkedIn
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 bg-card rounded-2xl border border-border">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  >
                    <MapPin size={19} style={{ color: GREEN }} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      Headquarters
                    </div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: NAVY }}
                    >
                      Kram ZI, Tunisia
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-card rounded-3xl p-8 lg:p-10 border border-border shadow-sm">
              {formSent ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  >
                    <CheckCircle2 size={28} style={{ color: GREEN }} />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
                  >
                    Message sent!
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    {"Thank you for reaching out. We'll get back to you within one business day."}
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-6 text-sm font-medium underline underline-offset-4"
                    style={{ color: GREEN }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3
                    className="text-xl font-bold mb-6"
                    style={{ fontFamily: "'Outfit', sans-serif", color: NAVY }}
                  >
                    Send us a message
                  </h3>
                  <form
                    className="flex flex-col gap-5"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSent(true);
                    }}
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground block mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          placeholder="Mohamed"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground block mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          placeholder="Ben Ali"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground block mb-2">
                        Service of Interest
                      </label>
                      <select className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm text-muted-foreground">
                        <option value="">Select a practice area</option>
                        <option>Cybersecurity</option>
                        <option>Project Development</option>
                        <option>HR Services</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground block mb-2">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your project or inquiry..."
                        className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98] mt-1"
                      style={{
                        backgroundColor: NAVY,
                        fontFamily: "'Outfit', sans-serif",
                      }}
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{ backgroundColor: "#070F1A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
            <div>
              <ImageWithFallback
                src="https://i.ibb.co/Jjy1d1F2/Layer-0-removebg-preview.png"
                alt="Syrentis"
                className="h-9 w-auto object-contain mb-5 brightness-0 invert"
              />
              <p className="text-sm text-white/35 leading-relaxed max-w-xs">
                Technology and consulting services based in Kram ZI, Tunisia.
                Serving clients across the region since 2016.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-white/40 mb-5">
                Services
              </h4>
              <ul className="flex flex-col gap-3">
                {["Cybersecurity", "Project Development", "HR Services"].map(
                  (s) => (
                    <li key={s}>
                      <span className="text-sm text-white/35 hover:text-white/65 cursor-pointer transition-colors">
                        {s}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-white/40 mb-5">
                Contact
              </h4>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:recrutement@syrentis.pro"
                  className="text-sm text-white/35 hover:text-white/65 transition-colors"
                >
                  recrutement@syrentis.pro
                </a>
                <a
                  href="https://www.linkedin.com/company/syrentis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/35 hover:text-white/65 transition-colors"
                >
                  LinkedIn
                </a>
                <span className="text-sm text-white/35">
                  Kram ZI, Tunisia
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/20">
              © {new Date().getFullYear()} Syrentis. All rights reserved.
            </p>
            <p className="text-xs text-white/20">
              Founded 2016 · Kram ZI, Tunisia
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
