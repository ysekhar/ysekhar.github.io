export const BOOK_CALENDAR_HREF =
  "https://calendar.app.google/7JkkxsDXkvRbPCmQ9";

export const SOCIAL = {
  github: "https://github.com/ysekhar",
  linkedin: "https://www.linkedin.com/in/ycsekhar",
  medium: "https://medium.com/@ycsekhar",
  youtube: "https://www.youtube.com/watch?v=EkfMbkLKEeQ",
  verilator: "https://github.com/verilator/verilator",
  pavona: "https://github.com/pavona/pavona",
} as const;

export const ABOUT_CREDENTIALS = [
  "20+ Years",
  "Chicago Booth MBA",
  "Director-level Leadership",
  "Teams up to 30",
  "DVCon TPC",
  "Verilator & Pavona Contributor",
] as const;

/** Compact trust line shown under the homepage hero. */
export const HOME_CREDENTIALS_STRIP = [
  "Two decades in silicon",
  "Booth MBA",
  "Open-source builder",
  "Verilator & Pavona",
  "DVCon TPC",
] as const;

export const HOME_THESIS_SUMMARY =
  "For two decades, advanced silicon engineering infrastructure lived inside proprietary EDA stacks. RISC-V, chiplets, sovereign silicon, and AI-driven custom silicon are expanding who needs industrial-grade flows — and which layers of the stack become strategically open first.";

export const HOME_THESIS_BULLETS = [
  "Infrastructure phase: open tooling is becoming ecosystem infrastructure, not just a cost shortcut.",
  "Coverage as ship decision: teams verify until residual risk no longer justifies the cost of continuing.",
  "Open stack still building the instrument: the coverage and sign-off layers commercial EDA took for granted are still being built in the open.",
] as const;

/** Top advisory areas for the homepage — full list on /work. */
export const HOME_ADVISORY_AREAS = [
  "Silicon engineering strategy and organisation build-out",
  "Open-source verification adoption (pyUVM, CocoTB, Verilator)",
  "EDA vendor strategy and ROI realisation",
] as const;

export const HOME_CONSULTING_LEAD =
  "Closed-source silicon engineering licences cost millions a year. Where open wins is code you can audit, extend, and own — not lock-in renegotiated from zero leverage.";

export const HOME_VERILATOR_SUMMARY =
  "Native FSM coverage in Verilator: state and arc coverage recovered directly from the RTL, extended across non-enum, case-free, wide-encoding, and primitive-wrapper styles, plus determinism fixes and per-instance hierarchy coverage.";

export const HOME_PAVONA_SUMMARY =
  "Contributor to GlobalPlatform's open secure-silicon distribution: reset-safe DV library, access-control and OTP-controller verification, and the methodology documentation new engineers read.";

export const PAVONA_RESOURCES = [
  {
    label: "UVM infrastructure guide",
    href: "/writings/building-scalable-systemverilog-uvm-infrastructure-open-silicon-ips",
    external: false,
  },
  {
    label: "Reset-safe porting guide",
    href: "/writings/pavona-dv-reset-safe-testbench-porting-guide",
    external: false,
  },
  {
    label: "RFC 2026-01 — reset management",
    href: "/writings/rfc-2026-01-reset-management-in-dv-testbenches",
    external: false,
  },
  {
    label: "Countermeasure verification framework",
    href: "https://github.com/pavona/pavona/blob/main/doc/contributing/dv/sec_cm_dv_framework/README.md",
    external: true,
  },
] as const;

export const VERILATOR_PRS_HREF =
  "https://github.com/verilator/verilator/pulls?q=is%3Apr+author%3Aysekhar";

export const HOME_THESIS_READ_MORE_HREF =
  "/writings/silicon-engineering-inevitability-open-source";

export const HOME_WRITING_CTA = {
  title: "Free, open source, and ready to ship.",
  body: "Open-source silicon infrastructure, in production and on the page. Read hosted essays, explore Verilator and Pavona contributions, and follow the methodology behind open flows.",
  primaryLabel: "Schedule a call",
  primaryHref: BOOK_CALENDAR_HREF,
  secondaryLabel: "View work",
  secondaryHref: "/work",
} as const;

export const ABOUT_PAGE_CTA = {
  title: "Let's find the fit.",
  body: "If the background resonates and you have a hard problem in silicon or open infrastructure, a thirty-minute call is the fastest way to find out if there's a match.",
  primaryLabel: "Schedule a call",
  primaryHref: BOOK_CALENDAR_HREF,
  secondaryLabel: "See the work",
  secondaryHref: "/work",
} as const;

export const WORK_PAGE_CTA = {
  title: "Put the proof to work.",
  body: "The advisory areas are proven in production. If one of them maps to a challenge you're carrying, let's talk through the specifics.",
  primaryLabel: "Schedule a call",
  primaryHref: BOOK_CALENDAR_HREF,
  secondaryLabel: "Read the thinking",
  secondaryHref: "/writings",
} as const;

export const WRITINGS_PAGE_CTA = {
  title: "From the page to your team.",
  body: "If something in the archive sparked a question or fits a problem you're working through, the next step is a conversation.",
  primaryLabel: "Schedule a call",
  primaryHref: BOOK_CALENDAR_HREF,
  secondaryLabel: "See the work",
  secondaryHref: "/work",
} as const;

export const ABOUT_INTRO =
  "Most executives stop at deciding what should be built. Most engineers stop at building it. My career has been spent across both: setting direction, aligning teams behind it, and writing the code that delivers it.";

/** Answer-first entity summary for About hero and AEO (sr-only + speakable). */
export const ABOUT_ENTITY_SUMMARY =
  "Yogish Sekhar is a semiconductor engineering executive with more than twenty years in silicon engineering, EDA, and secure silicon systems. He contributes to open-source infrastructure in Verilator and Pavona, holds an MBA from the University of Chicago Booth School of Business, and advises teams on verification strategy, EDA economics, and engineering organisation build-out.";

export const ABOUT_HERO_SUPPORTING =
  "His career spans executive direction and hands-on infrastructure work — leading global teams of up to thirty engineers, driving commercial outcomes, and shipping production code in the open stack.";

export const ABOUT_CREDENTIALS_SUMMARY =
  "20+ years across Intel, Arm, Broadcom, Dialog Semiconductors, Siemens EDA, Ericsson, Imagination Technologies, and zeroRISC; Chicago Booth MBA; DVCon Technical Program Committee; open-source contributor to Verilator and Pavona.";

export const ABOUT_EMPLOYERS = [
  "zeroRISC",
  "Imagination Technologies",
  "Siemens EDA",
  "Ericsson",
  "Dialog Semiconductors",
  "Arm",
  "Broadcom",
  "Intel",
] as const;

export const ABOUT_CAREER_TIMELINE = [
  {
    era: "2020s — Executive & open-source builder",
    detail:
      "Director-level leadership at Imagination Technologies; hardware engineering and secure-silicon work at zeroRISC; contributor to Verilator coverage infrastructure and Pavona secure-silicon methodology.",
  },
  {
    era: "2010s — EDA, business development & global scale",
    detail:
      "Business development and strategic accounts at Siemens Digital Industries Software; matrix leadership of application engineers worldwide; Ericsson and Imagination in silicon engineering and infrastructure roles.",
  },
  {
    era: "2000s — Silicon engineering foundations",
    detail:
      "Design verification and silicon engineering at Intel, Broadcom, Arm, and Dialog Semiconductors — building the bench-level depth that later informed executive and open-stack work.",
  },
  {
    era: "Education — Chicago Booth MBA",
    detail:
      "Strategy, platform economics, organisational scaling, and technology ecosystems — the lens applied to open silicon infrastructure and EDA vendor leverage.",
  },
] as const;

export const ABOUT_MBA_LENS =
  "The Booth MBA is not a line on a résumé — it is how I read vendor leverage, platform economics, and when open infrastructure changes the cost of shipping silicon. That lens shows up in advisory work on EDA strategy, engineering cost transformation, and how teams should invest in verification infrastructure.";

export const ABOUT_BUILDER_CARDS = [
  {
    title: "Verilator",
    description:
      "Contributor to native FSM and hierarchy-aware coverage in the open-source SystemVerilog simulator used across industry and academia.",
    href: "/work#proof",
    cta: "See what's shipped",
  },
  {
    title: "Pavona & zeroRISC",
    description:
      "Secure-silicon DV methodology, reset-safe testbenches, and OTP verification work aligned with GlobalPlatform and zeroRISC's open silicon mission.",
    href: "/work#proof",
    cta: "See what's shipped",
  },
] as const;

export const ABOUT_INTEREST_GROUPS = [
  {
    label: "Infrastructure",
    items: [
      "Open-source silicon engineering infrastructure",
      "Verilator internals",
      "Modular EDA systems",
      "RISC-V ecosystems",
    ],
  },
  {
    label: "Verification",
    items: [
      "Coverage systems and observability",
      "pyUVM and Python-native DV",
      "Silicon engineering methodology",
    ],
  },
  {
    label: "Economics & security",
    items: [
      "Infrastructure economics",
      "Secure silicon",
      "Secure compute infrastructure",
      "Software-native hardware engineering",
    ],
  },
] as const;

export type AboutFaqItem = {
  question: string;
  answer: string;
};

export const ABOUT_FAQ: AboutFaqItem[] = [
  {
    question: "Who is Yogish Sekhar?",
    answer:
      "Yogish Sekhar is a semiconductor engineering executive with more than twenty years in silicon engineering, EDA, and secure silicon systems. He contributes to Verilator and Pavona, holds an MBA from Chicago Booth, and advises on open verification, EDA strategy, and engineering organisation build-out.",
  },
  {
    question: "What does Yogish Sekhar advise on?",
    answer:
      "Advisory areas include silicon engineering strategy, open-source verification adoption (pyUVM, CocoTB, Verilator), EDA vendor strategy and ROI, engineering cost transformation, and engineering analytics. Full scope and shipped proof are on the Work page.",
  },
  {
    question: "What has Yogish Sekhar shipped in open source?",
    answer:
      "Production contributions in Verilator include native FSM coverage, extended detection styles, determinism fixes, and per-instance hierarchy coverage. Pavona and zeroRISC work includes reset-safe DV libraries, OTP verification, and methodology documentation merged and in use today.",
  },
  {
    question: "How can I contact Yogish Sekhar?",
    answer:
      "Schedule a call via the calendar link on this site, or connect on LinkedIn. Substantive advisory and collaboration inquiries are welcome through those channels.",
  },
  {
    question: "Where is Yogish Sekhar based?",
    answer:
      "Yogish Sekhar is based in the United Kingdom and has led and contributed across global multi-site engineering organisations throughout his career.",
  },
];

export const ABOUT_EXPLORE_LINKS = [
  {
    label: "Read the open silicon thesis",
    href: "/writings/silicon-engineering-inevitability-open-source",
  },
  {
    label: "See how I help teams",
    href: "/work",
  },
  {
    label: "See what's shipped in open source",
    href: "/work#proof",
  },
  {
    label: "Read the writings archive",
    href: "/writings",
  },
] as const;

export const ABOUT_BACKGROUND_PARAGRAPHS = [
  "I've spent more than twenty years in semiconductor engineering across silicon engineering, infrastructure, EDA, and secure silicon systems.",
  "Experience includes zeroRISC, Imagination Technologies, Siemens EDA, Ericsson, Dialog Semiconductors, Arm, Broadcom, and Intel.",
  "I also hold an MBA from the University of Chicago Booth School of Business, where my focus included strategy, platform economics, organisational scaling, and technology ecosystems.",
  "That combination shapes how I think about open silicon infrastructure: not just as an engineering problem, but as an ecosystem and economic transition.",
] as const;

export const ADVISORY_AREAS = [
  "Silicon engineering strategy and organisation build-out",
  "Open-source verification adoption (pyUVM, CocoTB, Verilator)",
  "EDA vendor strategy and ROI realisation",
  "Engineering cost transformation and restructuring",
  "Engineering analytics and metrics functions",
] as const;

export const WORK_AREAS = [
  {
    title: "Silicon engineering infrastructure",
    description:
      "Coverage systems, methodology, simulator infrastructure, reset-safe architectures, scalable DV frameworks, and open-source silicon engineering tooling.",
  },
  {
    title: "Open-source EDA",
    description:
      "Contributions to Verilator and modern open silicon engineering flows around coverage instrumentation, FSM analysis, hierarchy-aware coverage, observability, and debug infrastructure.",
  },
  {
    title: "Secure silicon systems",
    description:
      "Pavona ecosystem work around secure silicon verification, access-control and OTP-controller verification, reset architecture, and Root-of-Trust DV infrastructure.",
  },
  {
    title: "Silicon engineering economics",
    description:
      "Commercial licences come with locks the invoice doesn't list: project-specific history trapped in a proprietary database, testbenches tied to one tool's dialect, per-seat fees renegotiated yearly from zero leverage. Open infrastructure turns the locks back into choices.",
  },
] as const;

export const FOCUS_LAYERS = [
  {
    title: "Enabling layer — the environment",
    description:
      "Evidence has to be generated before it can be trusted. The reset-safe UVM methodology in Pavona is that foundation: the testbench structure and stimulus that exercise a design thoroughly enough to measure how well it behaves. No foundation, no evidence.",
    status: "Shipped" as const,
  },
  {
    title: "Produce — evidence you can trust",
    description:
      "Every ship decision is only as good as the evidence behind it. My Verilator work raises that quality: catching what other tools miss, staying reproducible run to run, and resolving to each instance rather than a flattened total. Better evidence, better decisions.",
    status: "Shipped" as const,
  },
  {
    title: "Consume — a residual-risk verdict",
    description:
      "A pile of numbers is not a decision. UCIS as an interchange format, coverage merge and analytics, and open debug visualisation turn that evidence into the answer that matters: how much risk is left, and is it safe to stop?",
    status: "Roadmap" as const,
  },
] as const;

export const PROOF_ITEMS = [
  {
    tag: "The capability itself",
    text: "Native FSM state and arc coverage, recovered directly from the RTL. A coverage type the open flow simply did not have.",
  },
  {
    tag: "Complete",
    text: "Detecting the state machines other tools miss: non-enum state variables, case-free if/else chains, wide state encodings, and primitive wrappers.",
  },
  {
    tag: "Reproducible",
    text: "Deterministic detection and stable tests, so the same RTL produces the same coverage number on every run.",
  },
  {
    tag: "Granular",
    text: "Per-instance coverage rather than flattened totals. Counts preserved down to each hierarchy instance.",
  },
] as const;

export const LEADERSHIP_RESULTS = [
  {
    highlight: "$8M OpEx delivered",
    rest: "through restructuring and vendor renegotiation",
  },
  {
    highlight: "$1.5M → $15M ARR account recovery",
    rest: "; $65M cumulative five-year upsell",
  },
  {
    highlight: "Built and led engineering teams of up to 30 engineers",
    rest: "across global multi-site organisations",
  },
  {
    highlight: "Technical Manager of the Year",
    rest: ", three consecutive years",
  },
] as const;

/** Homepage hero metrics — Apple-style impact row (full list stays on /about). */
export const HOME_LEADERSHIP_METRICS = [
  {
    value: "$65M",
    label: "Revenue upsell",
    detail:
      "Cumulative five-year upsell; $1.5M to $15M ARR account recovery.",
  },
  {
    value: "$8M",
    label: "OpEx delivered",
    detail: "Delivered through restructuring and vendor renegotiation.",
  },
  {
    value: "30+",
    label: "Engineers led",
    detail: "Built and led teams across global multi-site organisations.",
  },
] as const;

export const HOME_LEADERSHIP_METRICS_FOOTNOTE =
  "Technical Manager of the Year — three consecutive years.";

export const INTERESTS = [
  "Open-source silicon engineering infrastructure",
  "Coverage systems and observability",
  "pyUVM and Python-native DV",
  "Secure silicon",
  "Verilator internals",
  "Silicon engineering methodology",
  "RISC-V ecosystems",
  "Infrastructure economics",
  "Modular EDA systems",
  "Scalable engineering systems",
  "Software-native hardware engineering",
  "Secure compute infrastructure",
] as const;
