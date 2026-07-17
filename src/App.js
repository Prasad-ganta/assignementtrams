import React, { useEffect, useRef, useState } from "react";
import { Menu, ArrowRight, Quote } from "lucide-react";

/* ---------------------------------------------------------
   Design tokens (matched to the supplied Figma screenshot)
   --------------------------------------------------------- */
const INK = "#14140F";
const CORAL = "#F2604B";
const PINK = "#F7C7D6";
const MINT = "#C7EAD3";
const MINT_BG = "#CDEBDA";
const MUSTARD = "#E4B94E";
const PURPLE = "#6C4FA1";

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Poppins:wght@300;400;500;600&display=swap');
    .font-display { font-family: 'Baloo 2', cursive; }
    .font-body { font-family: 'Poppins', sans-serif; }

    /* ---- animation primitives ---- */
    @keyframes float-y {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @keyframes fade-up {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes draw-line {
      from { stroke-dashoffset: 400; }
      to   { stroke-dashoffset: 0; }
    }
    @keyframes pop-in {
      0%   { opacity: 0; transform: scale(0.6); }
      70%  { opacity: 1; transform: scale(1.06); }
      100% { opacity: 1; transform: scale(1); }
    }

    .reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .reveal.in-view {
      opacity: 1;
      transform: translateY(0);
    }

    .float-anim { animation: float-y 4.5s ease-in-out infinite; }

    .avatar-pop {
      opacity: 0;
      transform: scale(0.6);
      animation: pop-in 0.5s ease forwards;
    }

    .hero-line {
      stroke-dasharray: 400;
      stroke-dashoffset: 400;
      animation: draw-line 1.4s ease forwards 0.3s;
    }

    @media (prefers-reduced-motion: reduce) {
      .reveal, .reveal.in-view { opacity: 1; transform: none; transition: none; }
      .float-anim, .avatar-pop, .hero-line { animation: none; opacity: 1; transform: none; stroke-dashoffset: 0; }
    }
  `}</style>
);

/* ---------------------------------------------------------
   Scroll-reveal hook + wrapper
   --------------------------------------------------------- */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView(0.15);
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "in-view" : ""} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
};

/* ---------------------------------------------------------
   Small reusable bits
   --------------------------------------------------------- */
const Highlight = ({ children, bg = MINT, underline = false }) => (
  <span className="relative inline-block px-2">
    <span
      className="absolute inset-0 rounded-full -z-10"
      style={{ backgroundColor: bg, transform: "scale(1.05)" }}
    />
    {children}
    {underline && (
      <svg
        className="absolute left-0 -bottom-2 w-full"
        height="8"
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
      >
        <path d="M0 4 Q 50 8 100 4" stroke={MUSTARD} strokeWidth="3" fill="none" />
      </svg>
    )}
  </span>
);

const Underline = ({ children }) => (
  <span className="relative inline-block">
    {children}
    <svg
      className="absolute left-0 -bottom-1.5 w-full"
      height="6"
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
    >
      <path d="M0 3 Q 50 6 100 3" stroke={MUSTARD} strokeWidth="3" fill="none" />
    </svg>
  </span>
);

const ReadMore = ({ children = "Read more" }) => (
  <button className="group font-body flex items-center gap-3 text-sm text-[15px] font-medium mt-2">
    <span className="border-b border-transparent group-hover:border-current transition">
      {children}
    </span>
    <ArrowRight
      size={16}
      className="transition-transform duration-300 group-hover:translate-x-2"
      style={{ color: CORAL }}
    />
  </button>
);

const Avatar = ({ src, size = 88, className = "" }) => (
  <div
    className={`rounded-full overflow-hidden ring-4 ring-white shadow-sm shrink-0 ${className}`}
    style={{ width: size, height: size }}
  >
    <img src={src} alt="" className="w-full h-full object-cover" />
  </div>
);

/* Decorative squiggle (SVG line) — draws itself in on mount */
const Squiggle = ({ className = "", color = CORAL, flip = false, animated = true }) => (
  <svg
    viewBox="0 0 200 300"
    className={className}
    style={{ transform: flip ? "scaleX(-1)" : undefined }}
  >
    <path
      d="M40 0 C 120 40, -20 80, 60 130 S 160 210, 60 260 S -20 300, 60 300"
      stroke={color}
      strokeWidth="3"
      fill="none"
      className={animated ? "hero-line" : ""}
    />
    <path
      d="M20 10 C 100 50, -40 90, 40 140 S 140 220, 40 270"
      stroke="#111"
      strokeWidth="2"
      fill="none"
      opacity="0.7"
      className={animated ? "hero-line" : ""}
      style={{ animationDelay: "0.5s" }}
    />
  </svg>
);

/* ---------------------------------------------------------
   Sections
   --------------------------------------------------------- */
const NAV_LINKS = ["Home", "Studio", "Services", "Contact", "FAQs"];

function Header() {
  return (
    <header className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-6">
      <span className="font-display text-2xl font-semibold" style={{ color: INK }}>
        Elementum
      </span>
      <nav className="hidden md:flex items-center gap-8 font-body text-sm text-[#333]">
        {NAV_LINKS.map((l) => (
          <a key={l} href="#" className="hover:text-black transition-colors">
            {l}
          </a>
        ))}
      </nav>
      <button className="p-2 rounded-full hover:bg-black/5 transition">
        <Menu size={22} />
      </button>
    </header>
  );
}

const HERO_AVATARS = [
  { src: "https://i.pravatar.cc/150?img=13", size: 82, pos: "top-2 left-2" },
  { src: "https://i.pravatar.cc/150?img=15", size: 78, pos: "top-10 left-24" },
  { src: "https://i.pravatar.cc/150?img=33", size: 100, pos: "top-0 left-56" },
  { src: "https://i.pravatar.cc/150?img=12", size: 84, pos: "top-16 left-64" },
  { src: "https://i.pravatar.cc/150?img=51", size: 96, pos: "top-2 left-[26rem]" },
  { src: "https://i.pravatar.cc/150?img=60", size: 82, pos: "top-14 left-[33rem]" },
  { src: "https://i.pravatar.cc/150?img=68", size: 100, pos: "top-0 left-[41rem]" },
  { src: "https://i.pravatar.cc/150?img=65", size: 88, pos: "top-16 left-[47rem]" },
];

function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 md:px-10 pt-6 pb-20 text-center overflow-hidden">
      <Squiggle className="hidden md:block absolute -left-10 top-20 w-24 h-40 opacity-80" />

      <h1
        className="font-display text-[2.1rem] leading-[1.15] sm:text-5xl md:text-6xl font-semibold max-w-4xl mx-auto"
        style={{ animation: "fade-up 0.8s ease both" }}
      >
        The <Underline>thinkers</Underline> and doers were{" "}
        <Highlight bg={PINK}>changing</Highlight> the{" "}
        <Highlight bg={MINT}>status</Highlight> Quo with
      </h1>

      <p
        className="font-body text-[#555] max-w-xl mx-auto mt-6 text-[15px] leading-relaxed"
        style={{ animation: "fade-up 0.8s ease both", animationDelay: "150ms" }}
      >
        We are a team of strategists, designers communicators, researchers. Together,
        we belive that progress only happens when you refuse to play things safe.
      </p>

      {/* avatars — pop in staggered, then drift gently */}
      <div className="mt-14 hidden md:block relative h-40 max-w-4xl mx-auto">
        {HERO_AVATARS.map((a, i) => (
          <div
            key={i}
            className={`absolute ${a.pos} avatar-pop float-anim`}
            style={{
              animationDelay: `${300 + i * 80}ms, ${i * 300}ms`,
              animationName: "pop-in, float-y",
              animationDuration: "0.5s, 4.5s",
              animationTimingFunction: "ease, ease-in-out",
              animationIterationCount: "1, infinite",
              animationFillMode: "forwards, none",
            }}
          >
            <Avatar src={a.src} size={a.size} className="hover:scale-110 transition-transform duration-300" />
          </div>
        ))}
      </div>

      {/* mobile fallback: simple row */}
      <div className="mt-10 flex md:hidden justify-center flex-wrap gap-3">
        {HERO_AVATARS.map((a, i) => (
          <Avatar key={i} src={a.src} size={56} />
        ))}
      </div>
    </section>
  );
}

function TomorrowSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl -z-10"
        style={{ backgroundColor: "#FBEAE3" }}
      />
      <Reveal>
        <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight font-semibold">
          <Underline>Tomorrow</Underline> should be better than{" "}
          <Highlight bg={MINT}>today</Highlight>
        </h2>
        <p className="font-body text-[#555] mt-5 max-w-md text-[15px] leading-relaxed">
          We are a team of strategists, designers communicators, researchers.
          Together, we belive that progress only happens when you refuse
          to play things safe.
        </p>
        <ReadMore />
      </Reveal>

      <Reveal delay={150} className="relative flex justify-center md:justify-end">
        <div
          className="absolute -top-6 right-10 md:right-24 w-16 h-16 rotate-12 float-anim"
          style={{ backgroundColor: CORAL }}
        />
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-lg transition-transform duration-500 hover:scale-105">
          <img
            src="https://picsum.photos/seed/meetingroom/600/600"
            alt="Team in a meeting"
            className="w-full h-full object-cover"
          />
        </div>
        <svg
          className="hidden md:block absolute -bottom-16 -right-10 w-72 h-32"
          viewBox="0 0 300 120"
        >
          <path
            d="M0 10 C 80 10, 60 100, 160 90 S 280 40, 300 100"
            stroke={CORAL}
            strokeWidth="2.5"
            fill="none"
            className="hero-line"
          />
        </svg>
      </Reveal>
    </section>
  );
}

function ProgressSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <Reveal className="relative flex justify-center md:justify-start order-2 md:order-1">
        <div
          className="absolute -top-8 left-4 w-14 h-14 float-anim"
          style={{
            backgroundColor: CORAL,
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            animationDelay: "0.4s",
          }}
        />
        <div
          className="absolute -bottom-8 right-6 w-20 h-20 float-anim"
          style={{
            backgroundColor: CORAL,
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            animationDelay: "1.2s",
          }}
        />
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-lg transition-transform duration-500 hover:scale-105">
          <img
            src="https://picsum.photos/seed/coworkinglunch/600/600"
            alt="Team collaborating"
            className="w-full h-full object-cover"
          />
        </div>
      </Reveal>

      <Reveal delay={150} className="order-1 md:order-2">
        <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight font-semibold">
          <Highlight bg={MINT}>See</Highlight> how we can help you{" "}
          <Underline>progress</Underline>
        </h2>
        <p className="font-body text-[#555] mt-5 max-w-md text-[15px] leading-relaxed">
          We add a layer of fearless insights and action that allows change
          makers to accelerate their progress in areas such as brand, design
          digital, comms and social research.
        </p>
        <ReadMore />
      </Reveal>
    </section>
  );
}

const OFFERS = [
  {
    label: "Office of multiple\ninterest content",
    title: "Colaborative & partnership",
  },
  {
    label: "The hanger US Air force\ndigital experimental",
    title: "We talk about our weight",
  },
  {
    label: "Delta faucet content,\nsocial, digital",
    title: "Piloting digital confidence",
  },
];

function OfferSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <svg
        className="hidden md:block absolute right-10 -top-4 w-96 h-32 -z-10"
        viewBox="0 0 400 120"
      >
        <path
          d="M400 10 C 300 10, 320 100, 200 90 S 40 40, 20 100"
          stroke={CORAL}
          strokeWidth="2.5"
          fill="none"
        />
      </svg>

      <Reveal>
        <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
          What we <Highlight bg={MINT}>can</Highlight>
          <br />
          <Underline>offer</Underline> you!
        </h2>
      </Reveal>

      <div className="mt-12 divide-y divide-black/10 border-t border-b border-black/10">
        {OFFERS.map((o, i) => (
          <Reveal key={i} delay={i * 100}>
            <div className="group grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] items-center gap-3 md:gap-6 py-7 cursor-pointer transition-colors duration-300 hover:bg-black/[0.02] rounded-xl px-2 -mx-2">
              <p className="font-body text-sm text-[#666] whitespace-pre-line">
                {o.label}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-medium group-hover:translate-x-2 transition-transform duration-300">
                {o.title}
              </h3>
              <ArrowRight
                size={22}
                className="justify-self-end transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[color:var(--coral)]"
                style={{ "--coral": CORAL }}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const TESTIMONIAL_LEFT = [
  { src: "https://i.pravatar.cc/150?img=14", size: 64 },
  { src: "https://i.pravatar.cc/150?img=8", size: 56 },
  { src: "https://i.pravatar.cc/150?img=32", size: 88 },
  { src: "https://i.pravatar.cc/150?img=6", size: 56 },
];
const TESTIMONIAL_RIGHT = [
  { src: "https://i.pravatar.cc/150?img=11", size: 64 },
  { src: "https://i.pravatar.cc/150?img=52", size: 68 },
  { src: "https://i.pravatar.cc/150?img=54", size: 56 },
  { src: "https://i.pravatar.cc/150?img=59", size: 96 },
];

function Testimonials() {
  return (
    <section className="relative max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <Reveal>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-14">
          <Highlight bg={MINT}>What</Highlight> our customer
          <br />
          says <Underline>About Us</Underline>
        </h2>
      </Reveal>

      <div className="hidden lg:flex flex-col gap-10 absolute left-6 top-24">
        {TESTIMONIAL_LEFT.map((a, i) => (
          <Avatar
            key={i}
            src={a.src}
            size={a.size}
            className={`float-anim hover:scale-110 transition-transform duration-300 ${i % 2 ? "ml-10" : ""}`}
            style={{ animationDelay: `${i * 350}ms` }}
          />
        ))}
      </div>
      <div className="hidden lg:flex flex-col gap-10 absolute right-6 top-24 items-end">
        {TESTIMONIAL_RIGHT.map((a, i) => (
          <Avatar
            key={i}
            src={a.src}
            size={a.size}
            className={`float-anim hover:scale-110 transition-transform duration-300 ${i % 2 ? "mr-10" : ""}`}
            style={{ animationDelay: `${i * 400 + 200}ms` }}
          />
        ))}
      </div>

      <Reveal delay={200}>
        <div
          className="max-w-xl mx-auto rounded-[2.5rem] px-8 py-10 md:px-12 md:py-12 text-center relative transition-shadow duration-500 hover:shadow-xl"
          style={{ backgroundColor: MINT }}
        >
          <Quote className="mx-auto mb-3" size={28} style={{ color: INK, opacity: 0.5 }} />
          <p className="font-body text-[15px] md:text-base text-[#333] leading-relaxed">
            Elementum delivered the site within the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved
            to be easy to use and reliable.
          </p>
          <Quote
            className="mx-auto mt-3 rotate-180"
            size={28}
            style={{ color: INK, opacity: 0.5 }}
          />
        </div>
      </Reveal>

      {/* mobile avatars row */}
      <div className="flex lg:hidden justify-center flex-wrap gap-3 mt-10">
        {[...TESTIMONIAL_LEFT, ...TESTIMONIAL_RIGHT].map((a, i) => (
          <Avatar key={i} src={a.src} size={48} />
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section
      className="relative overflow-hidden px-6 md:px-10 pt-20 pb-14 text-center"
      style={{ backgroundColor: MINT_BG }}
    >
      <div
        className="absolute right-10 top-1/3 w-24 h-28 -z-0"
        style={{
          backgroundColor: PURPLE,
          clipPath: "polygon(30% 0%, 100% 20%, 70% 100%, 0% 70%)",
        }}
      />
      <svg
        className="absolute left-1/2 -translate-x-1/2 top-4 w-40 h-16 opacity-70"
        viewBox="0 0 160 60"
      >
        <path d="M20 0 L10 40 M10 40 L0 30 M10 40 L20 32" stroke={CORAL} strokeWidth="2" fill="none" />
        <path d="M60 0 L50 40 M50 40 L40 30 M50 40 L60 32" stroke={CORAL} strokeWidth="2" fill="none" />
      </svg>

      <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight relative z-10">
        Subscribe to
        <br />
        our newsletter
      </h2>
      <p className="font-body text-[#444] mt-4 relative z-10">
        To make your stay special and even more memorable
      </p>
      <button
        className="mt-8 font-body text-sm font-medium px-7 py-3 rounded-full text-white relative z-10 hover:opacity-85 transition"
        style={{ backgroundColor: INK }}
      >
        Subscribe Now
      </button>
    </section>
  );
}

const FOOTER_COLS = [
  { title: "Company", links: ["Home", "Studio", "Service", "Blog"] },
  {
    title: "Terms & Policies",
    links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  },
  { title: "Follow Us", links: ["Instagram", "LinkedIn", "Youtube", "Twitter"] },
];

function Footer() {
  return (
    <footer style={{ backgroundColor: MINT_BG }} className="px-6 md:px-10 pt-10 pb-8">
      <div className="max-w-6xl mx-auto border-t border-black/10 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8 font-body text-sm">
        {FOOTER_COLS.map((col) => (
          <div key={col.title}>
            <h4 className="font-medium mb-3">{col.title}</h4>
            <ul className="space-y-2 text-[#444]">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-black transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="font-medium mb-3">Terms & Policies</h4>
          <p className="text-[#444] leading-relaxed">
            1498w Fluton ste, STE
            <br />
            2D Chicgo, IL 63867.
          </p>
          <p className="text-[#444] mt-2">(123) 456789000</p>
          <p className="text-[#444] mt-1">info@elementum.com</p>
        </div>
      </div>
      <p className="text-center font-body text-xs text-[#555] mt-10">
        ©2023 Elementum. All rights reserved
      </p>
    </footer>
  );
}

/* ---------------------------------------------------------
   App
   --------------------------------------------------------- */
export default function App() {
  return (
    <div className="bg-white text-[#14140F] min-h-screen">
      {FONTS}
      <Header />
      <Hero />
      <TomorrowSection />
      <ProgressSection />
      <OfferSection />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
