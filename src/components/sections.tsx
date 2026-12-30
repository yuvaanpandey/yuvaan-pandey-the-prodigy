import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealText } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { Gallery, Figure } from "@/components/Gallery";
import { media } from "@/lib/media";
import explainerPdf from "@/assets/docs/wicket-hotspot-explainer.pdf?url";
import paperPdf from "@/assets/docs/good-length-outside-off.pdf?url";

const links = {
  goodLength: "https://wsb.wharton.upenn.edu/is-a-good-length-the-most-dangerous-length-context-adjusted-wicket-rates-from-ipl-ball-tracking-data/",
  playingBooked: "https://wsb.wharton.upenn.edu/the-price-of-playing-booked-yellow-cards-and-cdm-value-in-la-liga/",
  icSports: "https://www.scitepress.org/PublicationsDetail.aspx?ID=yzzNkL2OeM4=&t=1",
};

/* ---------------- HERO ---------------- */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] pt-24 md:pt-32 pb-16 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div style={{ y, opacity }} className="lg:col-span-7 order-2 lg:order-1">
          <div className="flex items-center gap-3 mb-6">
            <span className="type-eyebrow">Portfolio · MMXXVI</span>
            <span className="h-px w-12 bg-border" />
            <span className="type-mono text-muted-foreground">Singapore</span>
          </div>
          <h1 className="type-hero">
            <RevealText text="Yuvaan" /> <br />
            <span className="font-display italic text-accent">
              <RevealText text="Pandey." />
            </span>
          </h1>
          <Reveal delay={0.4} className="mt-10 max-w-xl">
            <p className="font-display italic text-2xl md:text-3xl text-ink/85 leading-snug">
              Scholar. Researcher. Leader. Changemaker. Singapore Men's National Team cricketer.
            </p>
            <p className="mt-6 type-body max-w-lg">
              IB Diploma student at UWCSEA Dover with 10/10 Grade 7s at IGCSE and three Grade 11 Academic Awards.
              Elected to Sigma Xi for original research, published at icSPORTS 2026, and 1st place at the
              Wharton Moneyball Academy.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#explore" className="group inline-flex items-center gap-3 text-sm tracking-wide">
              <span className="link-underline">Explore the work</span>
              <span className="size-9 rounded-full bg-ink text-white flex items-center justify-center transition-transform group-hover:translate-x-1">↓</span>
            </a>
            <Link to="/contact" className="link-underline text-sm tracking-wide text-muted-foreground">
              Get in touch
            </Link>
          </Reveal>
        </motion.div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] w-full max-w-[480px] ml-auto overflow-hidden bg-surface"
          >
            <img src={media.mensPhotoshoot.src} alt={media.mensPhotoshoot.alt} width={media.mensPhotoshoot.w} height={media.mensPhotoshoot.h} className="absolute inset-0 size-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div className="type-mono">N° 01 — Singapore Men's National Team</div>
              <div className="type-mono">SG / 2026</div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="type-mono">Scroll</span>
        <span className="block h-10 w-px bg-ink/40 origin-top animate-[scrollLine_2s_ease-in-out_infinite]" />
        <style>{`@keyframes scrollLine{0%,100%{transform:scaleY(.3);opacity:.4}50%{transform:scaleY(1);opacity:1}}`}</style>
      </motion.div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
export function Marquee() {
  const items = ["10/10 Grade 7s · IGCSE", "Grade 11 Academic Awards × 3", "SMO Platinum", "Sigma Xi", "icSPORTS 2026", "Wharton Sports Analytics Journal × 2", "Wharton Moneyball · 1st Place", "CREST Gold × 2", "Chair, Ummeed Global Concern", "Awaaz Do · 11 festivals, 4 countries", "LSESU Economics Essay · High Commendation", "Cricscore+ × CricHeroes", "Singapore Men's National Team"];
  return (
    <section aria-hidden className="border-y border-border py-6 overflow-hidden marquee-fade">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="font-display italic text-2xl md:text-3xl text-ink/70">
            {t} <span className="text-accent mx-6">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------------- PILLARS ---------------- */
export function Pillars() {
  const pillars = [
    {
      k: "Scholar",
      to: "/about",
      points: ["10/10 Grade 7s at IGCSE · 6/6 A*", "Grade 11 Academic Awards in Physics, SEHS HL and Spanish B", "SMO Platinum · 99th percentile, Additional Mathematics"],
    },
    {
      k: "Researcher",
      to: "/research",
      points: ["Elected Associate Member of Sigma Xi, 2026", "Published in NHSJS, icSPORTS 2026 and the Wharton Sports Analytics Journal", "1st Place, Wharton Moneyball Academy research competition"],
    },
    {
      k: "Leader",
      to: "/leadership",
      points: ["Vice-Captain, Singapore U16 National Team", "Student Leadership Team, SSEP: Certificate of Leadership", "Producer, UN Night Bhangra"],
    },
    {
      k: "Changemaker",
      to: "/community",
      points: ["Chair, Ummeed Global Concern 2025–26: SGD 2,500+ raised", "Awaaz Do: 11 festivals in 4 countries, Best Documentary at 4", "Cricscore+ adopted across 95 STEAM IT partner schools"],
    },
    {
      k: "National Cricketer",
      to: "/cricket",
      points: ["Singapore Senior Men's National Team", "Singapore U19 squad, ICC U19 World Cup Division 2 Asia Qualifier, Jan 2027", "ACC Men's Premier Cup 2026, Kuala Lumpur", "Phoenix Roll of Honour, UWCSEA 2026"],
    },
  ];
  return (
    <section className="py-28 md:py-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">At a Glance</span>
          <h2 className="type-h2 mt-6 max-w-3xl">Five threads, <em className="font-display">one person.</em></h2>
        </Reveal>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-border border border-border">
          {pillars.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.05} className="h-full">
              <Link to={p.to} className="group bg-white p-7 h-full flex flex-col transition-colors hover:bg-surface">
                <div className="type-mono text-accent">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-serif text-2xl md:text-[28px] mt-4 leading-tight flex items-center justify-between gap-3">
                  {p.k}
                  <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
                </h3>
                <ul className="mt-6 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="relative pl-4 text-sm leading-relaxed text-ink/80">
                      <span className="absolute left-0 top-[0.6em] size-1.5 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  const stats = [
    { v: 10, suf: "/10", label: "Grade 7s — IGCSE" },
    { v: 99, suf: "th", label: "Percentile, Additional Maths" },
    { v: 4, suf: "", label: "Research Publications" },
    { v: 2.5, suf: "M+", label: "Views for Blind Women's Cricket" },
  ];
  return (
    <section id="about" className="py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="type-eyebrow">01 — About</span>
              <h2 className="type-h2 mt-6">
                Curiosity, rigour, <em className="font-display">impact.</em>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <p className="type-statement text-ink">
                An IB Diploma student at UWCSEA Dover, Olympiad mathematician and published sports analytics
                researcher — who also plays for Singapore's Men's National Cricket Team.
              </p>
              <div className="mt-10 grid sm:grid-cols-2 gap-8 type-body">
                <p>
                  My work sits at the intersection of <span className="text-ink">elite sport</span>,
                  <span className="text-ink"> rigorous research</span> and <span className="text-ink">human impact</span>.
                  Whether breaking down 140,000 IPL deliveries or leading a U16 national side, the discipline is the same:
                  curiosity, preparation, and the courage to commit.
                </p>
                <p>
                  Off the field I build tools for grassroots cricketers, have chaired a service initiative for children with
                  developmental disabilities, and tell stories about the athletes the game forgets — most recently in
                  the award-winning documentary <span className="text-ink">Awaaz Do</span>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 border-t border-border pt-12">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-5xl md:text-6xl text-ink tracking-tight">
                <Counter to={s.v} suffix={s.suf} />
              </div>
              <div className="mt-3 type-mono text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- EXPLORE ---------------- */
export const pages = [
  { to: "/about", label: "About", d: "Story, education and toolkit." },
  { to: "/achievements", label: "Achievements", d: "Academic, research, leadership and sporting honours." },
  { to: "/research", label: "Research", d: "IPL ball-tracking and Wharton Moneyball studies." },
  { to: "/leadership", label: "Leadership", d: "Captaincy, chairing and coordinating." },
  { to: "/community", label: "Impact", d: "Service and community work." },
  { to: "/projects", label: "Projects", d: "Cricscore+, Awaaz Do, internships." },
  { to: "/cricket", label: "Cricket", d: "Singapore Men's National Team and the road there." },
  { to: "/gallery", label: "Gallery", d: "National colours, film sets and stage lights." },
] as const;

export function Explore() {
  return (
    <section id="explore" className="py-28 md:py-36 px-6 md:px-12 border-t border-border">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">Explore</span>
          <h2 className="type-h2 mt-6">Go <em className="font-display">deeper.</em></h2>
        </Reveal>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {pages.map((p, i) => (
            <Reveal key={p.to} delay={i * 0.04} className="h-full">
              <Link to={p.to} className="group bg-white p-8 h-full min-h-[200px] flex flex-col justify-between transition-colors hover:bg-ink hover:text-white">
                <div className="type-mono opacity-60">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="font-serif text-3xl flex items-center justify-between">
                    {p.label}
                    <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
                  </h3>
                  <p className="mt-2 text-sm opacity-70">{p.d}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- EDUCATION ---------------- */
export function Education() {
  const ibSubjects = [
    "HL Mathematics: Analysis & Approaches",
    "HL Sports, Exercise & Health Science",
    "HL Physics",
    "SL Economics",
    "SL English Literature",
    "SL Spanish B",
  ];
  const commendations = ["Additional Mathematics", "Economics (×2)", "Coordinated Sciences"];
  const g11Awards = ["Physics", "Sports, Exercise & Health Science (HL)", "Spanish B SL"];

  return (
    <section className="bg-surface py-28 md:py-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">02 — Education</span>
          <h2 className="type-h2 mt-6 max-w-3xl">A foundation of <em className="font-display">rigour and curiosity.</em></h2>
        </Reveal>

        <div className="mt-20 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <div className="border-l border-ink/20 pl-8 relative">
              <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent" />
              <div className="type-mono text-muted-foreground">2013 — 2027</div>
              <h3 className="font-serif text-3xl md:text-4xl mt-3">UWCSEA Dover</h3>
              <p className="text-muted-foreground mt-2">Singapore · IGCSE & IB Diploma Programme</p>
              <div className="mt-8 space-y-3 type-body">
                <p><span className="text-ink font-medium">IGCSE.</span> 10 / 10 Grade 7s (school) · 6 / 6 A*</p>
                <p>
                  Additional Mathematics 99th percentile · Cambridge International Mathematics 97th · Economics 97th ·
                  Co-ordinated Science (Double Award) 97th · Physical Education 91st.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-px bg-border border border-border">
              {ibSubjects.map((s) => (
                <div key={s} className="bg-white p-6 hover:bg-surface transition-colors">
                  <div className="type-mono text-accent">IB</div>
                  <div className="font-serif text-xl mt-2">{s}</div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <div className="type-mono text-muted-foreground mb-3">Grade 11 Academic Awards · July 2026</div>
              <div className="flex flex-wrap gap-3">
                {g11Awards.map((c) => (
                  <span key={c} className="px-4 py-2 bg-ink text-white rounded-full text-sm">{c}</span>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Presented to students with the highest academic attainment in Grade 11 and a consistently excellent approach to learning.
              </p>
            </div>
            <div className="mt-8">
              <div className="type-mono text-muted-foreground mb-3">IGCSE Commendations & Awards · 2024–25</div>
              <div className="flex flex-wrap gap-3">
                {[...commendations, "GCSE PE Academic Award"].map((c) => (
                  <span key={c} className="px-4 py-2 border border-ink/15 rounded-full text-sm">{c}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ACHIEVEMENTS ---------------- */
export function Achievements() {
  const groups = [
    {
      g: "Academic Honours",
      items: [
        { t: "Grade 11 Academic Awards × 3", d: "Physics, Sports, Exercise & Health Science (HL) and Spanish B SL, UWCSEA 2026 — for the highest academic attainment in Grade 11." },
        { t: "IGCSE: 10/10 Grade 7s · 6/6 A*", d: "Top school grade in every subject. Additional Mathematics 99th percentile; Mathematics, Economics and Co-ordinated Science 97th." },
        { t: "IGCSE Certificates of Commendation", d: "Additional Mathematics, Economics (×2) and Coordinated Sciences — for high achievement and consistent top performance." },
        { t: "GCSE PE Academic Award", d: "Sole recipient — highest academic performance across the course." },
        { t: "SMO Platinum", d: "Singapore Mathematical Olympiad — among the top student mathematicians nationwide." },
        { t: "LSESU Economics Essay Competition", d: "High Commendation — scored 68/100 in a field of nearly 4,000 submissions." },
        { t: "KUMON Math Completion at 13", d: "Among the youngest completers in Singapore — seven years ahead of grade." },
      ],
    },
    {
      g: "Research",
      items: [
        { t: "Sigma Xi Associate Member", d: "Elected in 2026 to the world's largest general scientific research honor society — membership by nomination only — as one of few high school students internationally, for original research on ~140,000 IPL deliveries." },
        { t: "Wharton Sports Analytics Journal × 2", d: "Fall 2026 — the solo paper “Is a Good Length the Most Dangerous Length?” and the Moneyball team study “The Price of Playing Booked.”" },
        { t: "Presented at icSPORTS 2026", d: "Follow-up ball-tracking paper presented in October 2026 and published in the conference proceedings (pp. 163–170)." },
        { t: "1st Place, Wharton Moneyball Academy", d: "Research competition, University of Pennsylvania, July 2026." },
        { t: "CREST Gold Award × 2", d: "For the IPL ball-tracking study and the Cricscore+ platform." },
      ],
    },
    {
      g: "Leadership & Impact",
      items: [
        { t: "SSEP Certificate of Leadership", d: "Student Leadership Team. Helped scale the program from 100 to 280+ founders and 17 to 65+ ventures." },
        { t: "Chair, Ummeed Global Concern", d: "Nov 2025 – Jun 2026. Led a 15-member team in UWCSEA's service initiative for children with developmental disabilities in Mumbai; SGD 2,500+ raised." },
        { t: "Best Documentary × 4", d: "Awaaz Do — Kookai, Blue Bird, Asian Independent and Rameshwaram International Film Festivals. Best Director at Sundarban and Rameshwaram; Outstanding Achievement at Sundarban." },
        { t: "11 Festivals in 4 Countries", d: "Awaaz Do — including the Abhijaat Award (Dec 2026), Honorable Mention at the Kenya International Sports Film Festival (Nov 2026) and Official Selections in France, the US and India." },
        { t: "2.5M+ Views for Blind Women's Cricket", d: "Stories from the Stumps with CABI — the first and only high schooler to promote the first Blind Women's T20 World Cup." },
      ],
    },
    {
      g: "Cricket & Sport",
      items: [
        { t: "Singapore National Team", d: "Senior Men's National Team — including the ACC Men's Premier Cup 2026 in Kuala Lumpur — plus U19 and U16 (Vice-Captain)." },
        { t: "ICC U19 World Cup Qualifier Squad", d: "Selected for Singapore U19 — ICC U19 Men's Cricket World Cup Division 2 Asia Qualifier, 11–24 January 2027." },
        { t: "Phoenix Roll of Honour", d: "Cricket, UWCSEA Dover 2026. One of 3 students selected across the cricket program." },
        { t: "Player of the Final & Best Bowler", d: "SCA JID U15 League 2024 — including a five-wicket semi-final haul and a match-winning final." },
        { t: "Team MVP", d: "KRS Tour to Jamshedpur 2023–24 — consistent high-impact play." },
        { t: "Two-time MPL Champion", d: "MPL Junior League, UWCSEA." },
      ],
    },
  ];
  const certificates = [
    media.crestResearch, media.crestCricscore, media.awardBlueBird, media.awardAiffDoc,
    media.awardSundarbanDirector, media.awardSundarbanOutstanding, media.awardAiffDirector, media.ssepLeadership, media.peAward,
  ];
  return (
    <section id="achievements" className="py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <span className="type-eyebrow">03 — Awards</span>
            <h2 className="type-h2 mt-6">Recognition.</h2>
          </div>
          <p className="type-body max-w-md">Academic, research, leadership and sporting honours, grouped by area.</p>
        </Reveal>

        {groups.map((grp, gi) => (
          <div key={grp.g} className="mt-20">
            <Reveal className="flex items-baseline gap-6 border-t border-ink/15 pt-6 mb-8">
              <span className="font-serif italic text-accent text-2xl">{String(gi + 1).padStart(2, "0")}</span>
              <h3 className="font-serif text-3xl md:text-4xl">{grp.g}</h3>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {grp.items.map((it, i) => (
                <Reveal key={it.t} delay={i * 0.04} className="h-full">
                  <article className="group border border-border p-7 h-full min-h-[180px] flex flex-col justify-end transition-colors hover:bg-ink hover:text-white hover:border-ink">
                    <h4 className="font-serif text-2xl leading-tight">{it.t}</h4>
                    <p className="mt-3 text-sm leading-relaxed opacity-80">{it.d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        <Reveal className="mt-24 border-t border-border pt-12">
          <span className="type-eyebrow">Certificates</span>
          <h3 className="font-serif text-3xl md:text-4xl mt-4">On paper.</h3>
        </Reveal>
        <div className="mt-10">
          <Gallery photos={certificates} columns={3} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- LEADERSHIP ---------------- */
export function Leadership() {
  const roles = [
    { role: "Vice Captain", org: "Singapore U16 National Cricket Team", date: "Jun–Jul 2025", impact: "Led team to runner-up finish in ACC East Zone Cup. Tournament's 2nd highest wicket-taker." },
    { role: "Captain", org: "Knight Riders Sports U15", date: "Nov 2024", impact: "Led team to finals in nationwide SCA JID U15 League. Player of the Final + Best Bowler of Tournament." },
    { role: "Co-Captain", org: "UWCSEA U16A Basketball", date: "2024 — 2025", impact: "On-court leadership and team coordination across league and inter-school competitions." },
    { role: "Chair", org: "Ummeed Global Concern", date: "Nov 2025 — Jun 2026", impact: "Led a 15-member team in a service initiative supporting children with developmental disabilities in Mumbai. Raised SGD 2,500+." },
    { role: "Producer", org: "UN Night Bhangra · UWCSEA", date: "2026", impact: "Produced the Bhangra performance for UWCSEA's UN Night, which raised SGD 200K+, a year after dancing in it as a performer in 2025." },
    { role: "Workshop & Event Coordinator", org: "Socially Sustainable Entrepreneurship Program", date: "2025 — Present", impact: "Student Leadership Team. Helped scale the program from 100 to 280+ founders and 17 to 65+ ventures. Coordinate workshop speakers, the Launch and the Shark Tank Capstone. Awarded the SSEP Certificate of Leadership." },
    { role: "Chief Financial Officer", org: "SSEP · Community Creators School Team", date: "2024 — 2025", impact: "Built the full financial plan for an accessible community basketball league — budgets, cost projections and trade-offs between inclusion and sustainability." },
  ];
  return (
    <section id="leadership" className="bg-surface py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">04 — Leadership</span>
          <h2 className="type-h2 mt-6 max-w-3xl">Leading <em className="font-display">from the front,</em> on and off the field.</h2>
        </Reveal>

        <div className="mt-20">
          {roles.map((r, i) => (
            <Reveal key={r.role + r.org} delay={i * 0.05}>
              <div className="grid grid-cols-12 gap-6 py-8 md:py-10 border-t border-ink/15 group">
                <div className="col-span-12 md:col-span-2 type-mono text-muted-foreground pt-2">{r.date}</div>
                <div className="col-span-12 md:col-span-4">
                  <h3 className="font-serif text-3xl md:text-4xl group-hover:text-accent transition-colors">{r.role}</h3>
                  <div className="mt-1 text-muted-foreground">{r.org}</div>
                </div>
                <div className="col-span-12 md:col-span-6 type-body">{r.impact}</div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-ink/15" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- BHANGRA ---------------- */
export function Bhangra() {
  const years = [
    { y: "2025", role: "Performer", photos: [media.bhangra2025Stage, media.bhangra2025Final, media.bhangra2025Group, media.bhangra2025Sign, media.bhangra2025Stairs, media.bhangra2025Boys] },
    { y: "2026", role: "Producer", photos: [media.bhangra2026Final, media.bhangra2026Group, media.bhangra2026Producer, media.bhangra2026Lift, media.bhangra2026Selfie, media.bhangra2026Boys] },
  ];
  return (
    <section id="bhangra" className="bg-ink text-white py-28 md:py-40 px-6 md:px-12 relative grain">
      <div className="mx-auto max-w-[1400px] relative">
        <Reveal className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="type-eyebrow text-white/60">On Stage — UN Night</span>
            <h2 className="type-h2 mt-6">From the line-up to <em className="font-display">running the show.</em></h2>
          </div>
          <p className="lg:col-span-5 text-white/70">
            Yuvaan danced in the Bhangra performance at UWCSEA's UN Night in 2025, then came back in 2026
            as its producer.
          </p>
        </Reveal>
        {years.map((yr) => (
          <div key={yr.y} className="mt-20">
            <Reveal className="flex items-baseline gap-6 border-t border-white/15 pt-6 mb-8">
              <span className="font-serif italic text-accent text-3xl">{yr.y}</span>
              <span className="type-mono text-white/60">{yr.role}</span>
            </Reveal>
            <Gallery photos={yr.photos} columns={3} dark />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- RESEARCH ---------------- */
export function Research() {
  const ladder = [
    { k: "Location only", d: "Where the ball landed", v: 1.19 },
    { k: "Situation only", d: "Pace or spin, stage of innings, score", v: 1.61 },
    { k: "Both", d: "Location + situation", v: 1.72 },
  ];
  const publications = [
    {
      venue: "Wharton Sports Analytics Journal",
      date: "3 December 2026 · Fall 2026",
      title: "Is a Good Length the Most Dangerous Length?",
      authors: "Yuvaan Pandey",
      finding: "No: once match situation is accounted for, very short (5.60%) and full balls (5.52%) take wickets most often, while a good length (4.89%) sits close to the 4.68% average.",
      href: links.goodLength,
      cta: "Read in the journal",
    },
    {
      venue: "Wharton Sports Analytics Journal",
      date: "Fall 2026 · Moneyball team study",
      title: "The Price of Playing Booked",
      authors: "Harish Anand, Theodore Kim, Milo Lin, Alexandre Meiler and Yuvaan Pandey",
      finding: "Booked defensive midfielders contest fewer duels but win more of them, so a first yellow card alone does not justify a substitution.",
      href: links.playingBooked,
      cta: "Read in the journal",
    },
    {
      venue: "icSPORTS 2026",
      date: "Presented October 2026 · Proceedings pp. 163–170",
      title: "Does the “Good Length, Outside Off” Wicket Hotspot Survive Match Context?",
      authors: "Yuvaan Pandey",
      finding: "The hotspot is real but modest, at about 13% above average; game situation predicts wickets 36% better than location. The work also produced a free coaching tool that suggests where to bowl.",
      href: links.icSports,
      cta: "View in the proceedings",
    },
    {
      venue: "National High School Journal of Science",
      date: "NHSJS",
      title: "Does “Good Length Outside Off” Really Work?",
      authors: "Yuvaan Pandey",
      finding: "Good-length balls took wickets 4.97% of the time, against 5.78% for full balls and 6.61% for very short balls and bouncers.",
      href: paperPdf,
      cta: "Read the paper (PDF)",
    },
  ];
  return (
    <section id="research" className="py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">05 — Research</span>
          <h2 className="type-h2 mt-6 max-w-4xl">Is cricket's favourite <em className="font-display">wicket zone real?</em></h2>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="type-body">
              Every coach teaches it: land the ball on a <span className="text-ink">good length, just outside off stump</span>,
              and wickets will come. Dismissals really do cluster there — but bowlers don't aim there at random. Is the
              zone dangerous, or is it just where the ball lands when the match is?
            </p>
            <p className="type-body mt-6">
              Two studies on official Hawk-Eye ball-tracking data from the IPL set out to separate the spot from the situation.
            </p>
            <ul className="mt-8 space-y-3 type-body">
              {["Generalized Additive Models (GAM)", "Kernel density & zone-based wicket rates", "Match-grouped cross-validation", "Calibrated next-ball wicket probability"].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-accent" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={explainerPdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-ink text-white text-sm tracking-wide hover:bg-accent transition-colors">
                Read the plain-language explainer ↗
              </a>
              <a href={paperPdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 border border-ink text-sm tracking-wide hover:bg-ink hover:text-white transition-colors">
                Read the paper (PDF) ↗
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-6">
              <Stat big={<Counter to={135174} />} label="IPL Deliveries Modelled" />
              <Stat big={<Counter to={628} duration={1.4} />} label="IPL Matches" />
              <Stat big={<>+<Counter to={13} duration={1.4} />%</>} label="Zone Effect, Held-Out" />
            </div>
            <PitchHeatmap />
          </Reveal>
        </div>

        <div className="mt-24 grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <span className="type-mono text-accent">Study 02 · icSPORTS 2026</span>
            <h3 className="font-serif text-3xl md:text-4xl mt-4 leading-tight">Three models, one test.</h3>
            <p className="type-body mt-6">
              Each model had to pick out wicket balls in matches it had never seen. Wickets come about once every 21 balls,
              so random guessing scores 1×. If the landing spot carries information of its own, adding it to the situation should help.
            </p>
            <p className="type-body mt-6">
              It does — but only a little. Balls in the zone take wickets <span className="text-ink">5.3%</span> of the time
              against <span className="text-ink">4.7%</span> for an average ball, even though the situation alone predicts slightly
              fewer. The hotspot is about <span className="text-ink">13% above average</span>, while the game situation predicts wickets
              <span className="text-ink"> 36% better</span> than location does (average precision). The biggest single factor is timing:
              wickets are roughly twice as likely in the closing overs.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-border p-6 md:p-8 bg-white">
              <div className="flex items-center justify-between mb-6">
                <div className="type-mono">Fig. 02 — Better than guessing at spotting wicket balls</div>
                <div className="type-mono text-muted-foreground">1× = random</div>
              </div>
              <div className="space-y-6">
                {ladder.map((m, i) => (
                  <div key={m.k}>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <span className="font-serif text-xl">{m.k}</span>
                        <span className="ml-3 text-sm text-muted-foreground">{m.d}</span>
                      </div>
                      <span className="font-serif text-2xl">{m.v.toFixed(2)}×</span>
                    </div>
                    <div className="mt-2 h-3 bg-surface">
                      <motion.div
                        className={i === 2 ? "h-full bg-ink" : "h-full bg-accent"}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(m.v / 2) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Average precision relative to the 4.7% base rate, match-grouped cross-validation. Replicated on 213,078 ODI deliveries.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-20 border-t border-b border-ink py-14">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-1 type-mono text-accent">Key Finding</div>
            <p className="lg:col-span-11 font-display italic text-3xl md:text-5xl leading-tight text-ink">
              "Where you bowl is a small edge. When you bowl — and what's happening in the match — is most of the story."
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {[
            { k: "Published", v: "NHSJS, icSPORTS proceedings and Wharton Sports Analytics Journal" },
            { k: "Presented", v: "icSPORTS Conference, October 2026" },
            { k: "Recognised", v: "Sigma Xi Associate Membership, 2026" },
            { k: "Awarded", v: "CREST Gold Award" },
          ].map((p) => (
            <Reveal key={p.k} className="bg-white p-6 h-full">
              <div className="type-mono text-accent">{p.k}</div>
              <div className="font-serif text-xl mt-2">{p.v}</div>
            </Reveal>
          ))}
        </div>

        <div className="mt-28 border-t border-border pt-16">
          <Reveal>
            <h3 className="font-serif text-3xl md:text-4xl">Publications</h3>
          </Reveal>
          <div className="mt-10">
            {publications.map((p) => (
              <Reveal key={p.title}>
                <article className="grid grid-cols-12 gap-x-6 gap-y-4 py-8 border-t border-ink/15">
                  <div className="col-span-12 md:col-span-3">
                    <div className="type-mono text-accent">{p.venue}</div>
                    <div className="mt-2 text-sm text-muted-foreground">{p.date}</div>
                  </div>
                  <div className="col-span-12 md:col-span-9">
                    <h4 className="font-serif text-2xl leading-tight">{p.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{p.authors}</p>
                    <p className="mt-4 type-body">{p.finding}</p>
                    <a href={p.href} target="_blank" rel="noreferrer" className="mt-4 inline-block link-underline text-sm tracking-wide">
                      {p.cta} ↗
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
            <div className="border-t border-ink/15" />
          </div>
        </div>

        <div className="mt-28 grid lg:grid-cols-12 gap-12 items-start border-t border-border pt-16">
          <Reveal className="lg:col-span-5">
            <span className="type-mono text-accent">Wharton Moneyball Academy · July 2026</span>
            <h3 className="font-serif text-3xl md:text-4xl mt-4 leading-tight">
              The Price of Playing Booked: <em className="font-display">Yellow Cards and CDM Value in La Liga.</em>
            </h3>
            <p className="type-body mt-6">
              Should coaches substitute a defensive midfielder after a first yellow card? Using Wyscout event data for La Liga 2017–18,
              the team built an expected-goals model and a regression that prices every on-ball action in xG — then compared each
              player's booked and unbooked minutes.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">By Harish Anand, Theodore Kim, Milo Lin, Alexandre Meiler and Yuvaan Pandey · 1st place, research competition.</p>
            <a href={links.playingBooked} target="_blank" rel="noreferrer" className="mt-6 inline-block link-underline text-sm tracking-wide">
              Read in the Wharton Sports Analytics Journal ↗
            </a>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-6">
              <Stat big={<>−2.8</>} label="Duels per 90 after a first yellow" />
              <Stat big={<>+15.6</>} label="Pct-point rise in duel win rate" />
              <Stat big={<>−0.054</>} label="xG differential per 90 (p = 0.04)" />
            </div>
            <div className="mt-6 p-6 bg-surface">
              <div className="type-mono text-accent">Answer</div>
              <p className="font-serif text-2xl mt-3 leading-snug">
                A booked CDM defends differently — fewer duels, won more often — but the net cost is roughly one goal per 19 booked matches.
                A yellow card alone does not justify a substitution.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Stat({ big, label }: { big: React.ReactNode; label: string }) {
  return (
    <div className="border border-border p-6">
      <div className="font-serif text-3xl md:text-4xl">{big}</div>
      <div className="mt-3 type-mono text-muted-foreground">{label}</div>
    </div>
  );
}

export function PitchHeatmap() {
  // Pseudo heat distribution
  const cells = Array.from({ length: 8 * 6 });
  const intensity = (i: number) => {
    const x = i % 8; const y = Math.floor(i / 8);
    // hot zone: just outside off, good length
    const dx = x - 5.5; const dy = y - 3.5;
    return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 4);
  };
  return (
    <div className="mt-8 border border-border p-6 bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="type-mono">Fig. 01 — Wicket Probability Heatmap</div>
        <div className="type-mono text-muted-foreground">Hawk-Eye / 140k balls</div>
      </div>
      <div className="relative aspect-[8/6] w-full bg-[#fafbfc] border border-border">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 gap-px">
          {cells.map((_, i) => {
            const v = intensity(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.012 }}
                style={{ background: `rgba(4, 107, 210, ${v * 0.85})` }}
              />
            );
          })}
        </div>
        {/* Pitch stripe */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-12 border-x border-dashed border-ink/30" />
      </div>
      <div className="mt-3 flex items-center justify-between type-mono text-muted-foreground">
        <span>Leg side</span><span>Off stump</span><span>Outside off</span>
      </div>
    </div>
  );
}

/* ---------------- PROJECTS ---------------- */
export function Projects() {
  const projects = [
    {
      tag: "Founder · Since Nov 2023",
      title: "Cricscore+",
      desc: "Cricket scoring and analytics platform for grassroots players. Adopted by STEAM IT Foundation across 95 partner schools, supporting 500+ student-athletes. CREST Gold Award. Now in a product and analytics collaboration with CricHeroes — 50M+ cricketers — where its Efficiency Score, combined with CricHeroes' Pressure Index and Impact Score, reached the predictive accuracy of their MVP 2.0.",
      stack: ["Python", "Firebase", "Flutter", "Flask"],
    },
    {
      tag: "Creator & Podcaster · Since Jan 2025",
      title: "Stories From The Stumps",
      desc: "Podcast launched in January 2025, growing out of work with the Cricket Association for the Blind in India (CABI) since January 2024. First and only high schooler to promote the first Blind Women's T20 World Cup — 2.5M+ views, interviews with players, captains and coaches from 6 countries.",
      stack: ["Podcast", "Advocacy", "Interviews", "Social"],
    },
    {
      tag: "Producer & Director · Dec 2025",
      title: "Awaaz Do",
      desc: "“The World Will Listen” — a documentary on the Indian Blind Women's Cricket Team. Recognised at 11 festivals in 4 countries: Best Documentary at 4, Best Director at Sundarban and Rameshwaram, and the Abhijaat Award in December 2026.",
      stack: ["Documentary", "Fundraising", "Awareness"],
    },
    {
      tag: "1st Place · Research Competition",
      title: "Wharton Moneyball Academy",
      desc: "Three-week sports analytics program at the University of Pennsylvania. Team study on what a first yellow card costs a La Liga defensive midfielder, built on an expected-goals model and xG-weighted action values. Published in the Wharton Sports Analytics Journal, Fall 2026.",
      stack: ["R", "xG Modelling", "Regression", "Wyscout"],
    },
    {
      tag: "Data Analyst Intern, Scouting & Performance · Apr–Jun 2025",
      title: "Odisha FC · Indian Super League",
      desc: "Two seasons (2023–25) across 7 positions for the Performance Analysis & Scouting department. Position-specific ranking models (1,000-minute threshold, per-90 metrics, custom ratios, weighted scoring) delivered the best player per position, a ball-playing centre-back model and the league's most creative attacking midfielders. Report still referenced internally.",
      stack: ["Wyscout", "Ranking Models", "Excel", "XLOOKUP"],
    },
    {
      tag: "Operations Intern",
      title: "Bank of India · Staff Training College, Noida",
      desc: "Coordinated daily operations for 130+ trainees across 7 concurrent classrooms. Rerouted 80+ trainees during a scheduling disruption, unprompted; designed a two-lane check-in system and coordination grid that made waits 15–20% shorter. The system is still in use.",
      stack: ["Operations", "Process Design", "Scheduling"],
    },
  ];
  return (
    <section id="projects" className="bg-ink text-white py-28 md:py-40 px-6 md:px-12 relative grain">
      <div className="mx-auto max-w-[1400px] relative">
        <Reveal>
          <span className="type-eyebrow text-white/60">06 — Projects & Internships</span>
          <h2 className="type-h2 mt-6 max-w-3xl">Building things that <em className="font-display">matter.</em></h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <article className="bg-ink p-8 md:p-12 h-full flex flex-col justify-between min-h-[360px] group">
                <div className="flex items-start justify-between gap-6 type-mono text-white/50">
                  <span>{p.tag}</span>
                  <span>0{i + 1}</span>
                </div>
                <div className="mt-12">
                  <h3 className="font-serif text-3xl md:text-5xl leading-tight group-hover:text-accent transition-colors">{p.title}</h3>
                  <p className="mt-5 text-white/70 max-w-xl">{p.desc}</p>
                </div>
                <div className="mt-10 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="px-3 py-1.5 border border-white/20 rounded-full text-xs tracking-wide">{s}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- AWAAZ DO ---------------- */
export function AwaazDo() {
  const laurels = [
    { a: "Best Documentary", f: "Kookai IFF · Blue Bird FF · Asian Independent FF · Rameshwaram IFF" },
    { a: "Best Director", f: "Sundarban IFF · Rameshwaram IFF · Finalist, Asian Independent FF" },
    { a: "Outstanding Achievement", f: "Documentary — Sundarban IFF" },
    { a: "Abhijaat Award", f: "December 2026" },
    { a: "Honorable Mention", f: "Kenya International Sports Film Festival · November 2026" },
    { a: "Official Selection", f: "Beausoleil Côte d'Azur FICTS Festival, France (April 2027) · KIDS FIRST!, US · Madurai, India · Jagran Film Festival" },
  ];
  return (
    <section id="awaaz-do" className="py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <Figure photo={media.awaazPoster} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <span className="type-eyebrow">A Film by Yuvaan Pandey</span>
            <h2 className="type-h2 mt-6">Awaaz Do: <em className="font-display">The World Will Listen.</em></h2>
            <p className="type-body mt-8">
              A documentary on the Indian Blind Women's Cricket Team, made to support the team's fundraising and to put
              their voices in front of a wider audience. It grew out of <span className="text-ink">Stories from the Stumps</span>,
              Yuvaan's podcast and social series with the Cricket Association for the Blind in India around the first Blind
              Women's T20 World Cup.
            </p>
            <p className="mt-10 font-serif text-2xl md:text-3xl">11 festivals in 4 countries.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-px bg-border border border-border">
              {laurels.map((l) => (
                <div key={l.a} className="bg-white p-6">
                  <div className="font-serif text-2xl">{l.a}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{l.f}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-24 flex items-end justify-between flex-wrap gap-4 border-t border-border pt-8">
          <h3 className="font-serif text-3xl md:text-4xl">Stills & behind the scenes</h3>
          <span className="type-mono text-muted-foreground">Click any frame to enlarge</span>
        </Reveal>
        <div className="mt-10">
          <Gallery
            columns={3}
            photos={[media.awaazStill5, media.awaazStill1, media.awaazBts, media.awaazStill3, media.awaazStill4, media.awaazStill6, media.awaazStill2, media.awaazBts2]}
          />
        </div>

        <Reveal className="mt-24 flex items-end justify-between flex-wrap gap-4 border-t border-border pt-8">
          <h3 className="font-serif text-3xl md:text-4xl">Stories from the Stumps</h3>
          <span className="type-mono text-muted-foreground">CABI · 2.5M+ views · 6 countries</span>
        </Reveal>
        <div className="mt-10">
          <Gallery columns={3} photos={[media.podcast, media.podcast2, media.somjeet, media.trainStation, media.village]} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
export function Testimonials() {
  const quotes = [
    {
      q: "His Efficiency Score worked well alongside our own Pressure Index and Impact Score and in testing the combined system, it reached predictive accuracy of MVP 2.0. … He asks questions as readily as he offers solutions.",
      n: "Abhishek Desai", r: "Founder & CEO, CricHeroes",
    },
    {
      q: "Very few at the high school level build systems that are adopted, sustained, and trusted at scale. Yuvaan has done so through direct engagement, repeated iteration, and a clear understanding of real-world constraints.",
      n: "Anjali Kumari", r: "Founder, STEAM IT Foundation",
    },
    {
      q: "His final report was structured, technically rigorous, and practically relevant, the kind of work we continue to reference internally.",
      n: "Joy Gabriel & Rohan Sharma", r: "Head of Performance Analysis & Scouting · Owner, Odisha FC",
    },
    {
      q: "Yuvaan thinks in systems, takes ownership, and executes with discipline.",
      n: "Anurag Tripathi", r: "Principal, Staff Training College, Bank of India, Noida",
    },
  ];
  return (
    <section id="testimonials" className="bg-surface py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">In Their Words</span>
          <h2 className="type-h2 mt-6 max-w-3xl">What the people he's <em className="font-display">worked with</em> say.</h2>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {quotes.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.06} className="h-full">
              <figure className="bg-white border border-border p-8 md:p-10 h-full flex flex-col justify-between">
                <blockquote className="font-display italic text-2xl md:text-[28px] leading-snug text-ink">“{t.q}”</blockquote>
                <figcaption className="mt-8">
                  <div className="font-serif text-lg">{t.n}</div>
                  <div className="type-mono text-muted-foreground mt-1">{t.r}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CRICKET ---------------- */
export function Cricket() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-10%", "15%"]);

  const timeline = [
    { y: "2023", t: "First steps in competitive cricket", d: "MPL Junior League titles · KRS U13/U14 development." },
    { y: "2024", t: "Captain, KRS U15 — Champions", d: "Player of the Final, Best Bowler of Tournament — SCA JID U15." },
    { y: "2024–25", t: "Top Wicket-Taker — SCA Adult Div 2", d: "23 wickets in 9 matches. Youngest in top 50 at age 15/16." },
    { y: "Jun 2025", t: "Vice-Captain, Singapore U16", d: "ACC Men's U16 East Zone Cup, Malaysia — runner-up. 16 wickets; hat-trick vs Japan." },
    { y: "Jul 2025", t: "Singapore U19 — Bilateral T20s", d: "5 wickets in 2 matches @ 5.4 economy." },
    { y: "2025", t: "Singapore XI & Senior Reserve", d: "Singa Dragon Trophy & MB UMZ Trophy. Reserve for T20I Quadrangular & Asia Pacific Champions Trophy." },
    { y: "Nov 2025", t: "Singapore U19 — ACC Premier Cup, UAE", d: "Asia Cup qualifiers. Led Singapore with 5 wickets in 3 matches; won 2 of 3." },
    { y: "Feb 2026", t: "Singapore National Men's Team", d: "Singa Select XI vs KIOC Men's Tour of Singapore Series." },
    { y: "2026", t: "Senior Men's National Squad", d: "Asia Pacific Cricket Champions Trophy. U19 HPP Member. Phoenix Roll of Honour." },
    { y: "Aug 2026", t: "ACC Men's Premier Cup, Kuala Lumpur", d: "Selected for the Singapore National Men's Team — training camp from 20 Aug, tournament 28 Aug – 13 Sep." },
    { y: "Jan 2027", t: "Singapore U19 — ICC U19 World Cup Qualifier", d: "Selected for the ICC U19 Men's Cricket World Cup Division 2 Asia Qualifier, 11–24 January 2027." },
  ];
  const stats = [
    { v: 16, l: "Wickets, ACC East Zone Cup" },
    { v: 2.9, l: "Economy Rate" },
    { v: 23, l: "Wickets, SCA Adult Div" },
    { v: 3, l: "4-Wicket Hauls, SCA Div 2" },
  ];

  return (
    <section id="cricket" ref={ref} className="relative py-28 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="mx-auto max-w-[1400px] relative">
        <Reveal>
          <span className="type-eyebrow">07 — Cricket Journey</span>
          <h2 className="type-h2 mt-6 max-w-3xl">
            From school grounds to <em className="font-display">national colours.</em>
          </h2>
        </Reveal>

        <div className="mt-20 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute left-[88px] top-0 bottom-0 w-px bg-ink/15" />
              {timeline.map((m, i) => (
                <Reveal key={m.y + m.t} delay={i * 0.04}>
                  <div className="relative grid grid-cols-[88px_1fr] gap-6 pb-10">
                    <div className="font-serif italic text-accent text-lg pt-1">{m.y}</div>
                    <div className="relative pl-8">
                      <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-ink ring-4 ring-background" />
                      <h3 className="font-serif text-2xl md:text-[28px] leading-tight">{m.t}</h3>
                      <p className="mt-2 text-muted-foreground">{m.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <Reveal>
              <div className="grid grid-cols-2 gap-px bg-border border border-border">
                {stats.map((s) => (
                  <div key={s.l} className="bg-white p-6">
                    <div className="font-serif text-4xl md:text-5xl">
                      <Counter to={s.v} />
                    </div>
                    <div className="mt-3 type-mono text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-surface">
                <div className="type-mono text-accent">Playing Role</div>
                <p className="font-serif text-2xl mt-3 leading-snug">
                  Bowling all-rounder — right-arm off-spin, right-handed middle-order batter.
                </p>
              </div>
            </Reveal>
            <motion.div style={{ y: y1 }} className="hidden lg:block mt-12">
              <Figure photo={media.u19Bowling} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CRICKET GALLERY ---------------- */
export function CricketGallery() {
  const squads = [
    { t: "Senior Men's National Team", d: "Singapore Cricket Association", photos: [media.mensBatting, media.mensThrowing, media.mensTeam, media.mensPhotoshootAlt, media.mensWalkout] },
    { t: "Singapore U19", d: "ACC U19 Men's Premier Cup 2025 · UAE", photos: [media.u19Iran, media.u19Bowling, media.u19Malaysia, media.u19Team, media.u19Squad, media.u19Ceremony, media.u19Plane, media.u19DressingRoom] },
    { t: "Singapore U16 · Vice-Captain", d: "ACC Men's U16 East Zone Cup 2025 · Malaysia", photos: [media.u16Japan, media.u16Nepal, media.u16Photoshoot, media.u16Team, media.u16Semi, media.u16Final, media.u16Squad, media.u16Coach] },
  ];
  return (
    <section className="bg-surface py-28 md:py-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">In Colours</span>
          <h2 className="type-h2 mt-6">For <em className="font-display">Singapore.</em></h2>
        </Reveal>
        {squads.map((s) => (
          <div key={s.t} className="mt-20">
            <Reveal className="flex items-baseline justify-between flex-wrap gap-4 border-t border-ink/15 pt-6 mb-8">
              <h3 className="font-serif text-3xl md:text-4xl">{s.t}</h3>
              <span className="type-mono text-muted-foreground">{s.d}</span>
            </Reveal>
            <Gallery photos={s.photos} columns={3} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- COMMUNITY ---------------- */
export function Community() {
  const items = [
    { t: "Ummeed Global Concern", d: "Chair, Nov 2025 – Jun 2026, leading a 15-member team; Officer 2024–25 (UWCSEA). Service supporting children with developmental disabilities in Mumbai — Down syndrome, autism." },
    { t: "Genesis Special School", d: "Coach-mentor for weekly integration sessions promoting empathy, inclusion and student reflection." },
    { t: "Volunteer Mathematics Tutor", d: "Weekly 1-on-1 instruction in arithmetic and logical reasoning for primary school students." },
  ];
  const metrics = [
    { v: 2500, suf: "+", l: "SGD Raised for Ummeed" },
    { v: 100, suf: "+", l: "Volunteer Hours" },
    { v: 3, l: "Community Programs" },
  ];
  return (
    <section id="community" className="bg-surface py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">08 — Impact</span>
          <h2 className="type-h2 mt-6 max-w-3xl">Showing up <em className="font-display">for others.</em></h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.06}>
              <div className="bg-white border border-border p-8 h-full hover:border-ink transition-colors">
                <div className="type-mono text-accent">Initiative 0{i + 1}</div>
                <h3 className="font-serif text-2xl md:text-[28px] mt-6 leading-tight">{c.t}</h3>
                <p className="mt-4 text-muted-foreground">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 grid grid-cols-3 gap-6 border-t border-ink/15 pt-12">
          {metrics.map((m) => (
            <div key={m.l}>
              <div className="font-serif text-3xl md:text-6xl">
                <Counter to={m.v} suffix={m.suf ?? ""} />
              </div>
              <div className="mt-3 type-mono text-muted-foreground">{m.l}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- SKILLS ---------------- */
export function Skills() {
  const groups = [
    { t: "Technical", items: ["Python", "R", "Statistical Modelling", "Spatial Analysis", "Excel", "Streamlit", "GitHub"] },
    { t: "Domains", items: ["Sports Analytics", "Performance Evaluation", "Data Storytelling", "Leadership", "Entrepreneurship"] },
    { t: "Languages", items: ["English — Fluent", "Hindi — Proficient", "Spanish — Conversational"] },
    { t: "Certifications", items: ["Bronze Medallion Lifeguard", "CPR — First Aid", "Awesome Math Algebra I 1.5", "Model United Nations"] },
  ];
  return (
    <section className="py-28 md:py-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="type-eyebrow">09 — Skills</span>
          <h2 className="type-h2 mt-6">Toolkit.</h2>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-border pt-12">
          {groups.map((g, gi) => (
            <Reveal key={g.t} delay={gi * 0.06}>
              <div className="type-mono text-muted-foreground">{g.t}</div>
              <ul className="mt-6 space-y-3">
                {g.items.map((i) => (
                  <li key={i} className="font-serif text-2xl">{i}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 px-6 md:px-12 border-t border-border">
      <div className="mx-auto max-w-[1400px] text-center">
        <Reveal>
          <span className="type-eyebrow">10 — Contact</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-serif text-5xl md:text-8xl leading-[1.02] tracking-tight max-w-5xl mx-auto">
            Let's build something <em className="font-display italic text-accent">meaningful.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="mailto:yuvaanpandey@gmail.com"
            className="mt-16 inline-block font-display italic text-3xl md:text-5xl link-underline"
          >
            yuvaanpandey@gmail.com
          </a>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 type-mono text-muted-foreground">
            <span>Singapore</span>
            <span className="hidden md:block">·</span>
            <a href="tel:+6597230209" className="link-underline">+65 9723 0209</a>
            <span className="hidden md:block">·</span>
            <span>Available worldwide</span>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-12 flex items-center justify-center gap-6">
            {[
              { l: "LinkedIn", h: "#" }, { l: "Instagram", h: "#" }, { l: "YouTube", h: "#" }, { l: "GitHub", h: "#" },
            ].map((s) => (
              <a key={s.l} href={s.h} className="link-underline text-sm tracking-wide">{s.l}</a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 md:px-12">
      <div className="mx-auto max-w-[1400px] flex flex-col md:flex-row items-center justify-between gap-4 type-mono text-muted-foreground">
        <span>© MMXXVI · Yuvaan Pandey</span>
        <span>Designed & built with intention in Singapore</span>
      </div>
    </footer>
  );
}
