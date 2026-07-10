export type BlogContentType = "article" | "presentation" | "video";

export const BLOG_CONTENT_TYPE_OPTIONS: {
  slug: BlogContentType;
  title: string;
}[] = [
  { slug: "article", title: "Article" },
  { slug: "presentation", title: "Presentation" },
  { slug: "video", title: "Video" },
];

export function getBlogContentTypeLabel(type: BlogContentType): string {
  return (
    BLOG_CONTENT_TYPE_OPTIONS.find((option) => option.slug === type)?.title ??
    "Article"
  );
}

export type BlogCoverImage = {
  /** Public path under `/writings/covers/…` */
  src: string;
  alt: string;
  /** Provider-compliant credit, e.g. "Photo by X on Pexels" */
  attribution: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  sourceUrl: string;
  sourceLabel: string;
  contentType: BlogContentType;
  coverImage: BlogCoverImage;
};

function coverFor(
  slug: string,
  alt: string,
  photographer: string,
): BlogCoverImage {
  return {
    src: `/writings/covers/${slug}.jpg`,
    alt,
    attribution: `Photo by ${photographer} on Pexels`,
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "silicon-engineering-inevitability-open-source",
    title: "Silicon Engineering: The Inevitability of Open Source",
    excerpt:
      "From RTL design to tape-out: why the economics of shared infrastructure is reshaping how silicon gets built.",
    publishedAt: "2026-06-03",
    sourceUrl:
      "https://www.linkedin.com/pulse/silicon-engineering-inevitability-open-source-yogish-sekhar-r6f0e/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "silicon-engineering-inevitability-open-source",
      "Symmetrical industrial steel walkway converging toward a distant vanishing point",
      "Miguel Cuenca",
    ),
  },
  {
    slug: "why-pyuvm-python-driven-verification-disrupt-eda-industry",
    title:
      "Why pyUVM and Python-Driven Verification Will Disrupt the EDA Industry",
    excerpt:
      "Open silicon, Python-native verification, and pyUVM are reshaping how teams build, scale, and debug chip verification.",
    publishedAt: "2026-01-01",
    sourceUrl:
      "https://www.linkedin.com/pulse/why-pyuvm-python-driven-verification-disrupt-eda-industry-sekhar-vjy9e/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "why-pyuvm-python-driven-verification-disrupt-eda-industry",
      "Eyeglasses on a laptop reflecting sharp code against a soft-focus screen",
      "Kevin Ku",
    ),
  },
  {
    slug: "native-fsm-coverage-in-verilator-design-rationale-7412",
    title:
      "Native FSM coverage in Verilator: design and rationale (#7412)",
    excerpt:
      "Initial v1 implementation for native FSM coverage reporting in Verilator, with an improved coverage summary for code coverage data.",
    publishedAt: "2026-04-12",
    sourceUrl: "https://github.com/verilator/verilator/pull/7412",
    sourceLabel: "Verilator pull request #7412",
    contentType: "article",
    coverImage: coverFor(
      "native-fsm-coverage-in-verilator-design-rationale-7412",
      "Night pedestrian tunnel with cool linear lights leading into depth",
      "SplitShire",
    ),
  },
  {
    slug: "fsm-detection-beyond-simple-rtl-styles",
    title:
      "FSM detection beyond simple RTL styles (#7529, #7561, #7573, #7607)",
    excerpt:
      "Extends FSM coverage detection to non-enum state encodings using localparam-style identifiers and bare numeric literal state values.",
    publishedAt: "2026-05-03",
    sourceUrl: "https://github.com/verilator/verilator/pull/7529",
    sourceLabel: "Verilator pull request #7529",
    contentType: "article",
    coverImage: coverFor(
      "fsm-detection-beyond-simple-rtl-styles",
      "Foggy forest path with soft sunlight filtering through tall trees",
      "Roman Biernacki",
    ),
  },
  {
    slug: "per-instance-hierarchy-coverage-7636-7649",
    title: "Per-instance hierarchy coverage (#7636, #7649)",
    excerpt:
      "Adds coverage-per-instance support so Verilator preserves generated coverage counters per hierarchy instance.",
    publishedAt: "2026-05-21",
    sourceUrl: "https://github.com/verilator/verilator/pull/7636",
    sourceLabel: "Verilator pull request #7636",
    contentType: "article",
    coverImage: coverFor(
      "per-instance-hierarchy-coverage-7636-7649",
      "Low-angle view of a modern atrium with repeating floors under a large skylight",
      "Dũng Phạm",
    ),
  },
  {
    slug: "pavona-dv-reset-safe-testbench-porting-guide",
    title: "Pavona DV — Reset-Safe Testbench Porting Guide",
    excerpt:
      "How to port existing testbenches into Pavona’s reset-safe verification methodology without losing determinism.",
    publishedAt: "2026-03-27",
    sourceUrl:
      "https://github.com/pavona/pavona/blob/main/doc/contributing/dv/methodology/pavona_reset_safe_porting_guide.md",
    sourceLabel: "Pavona",
    contentType: "article",
    coverImage: coverFor(
      "pavona-dv-reset-safe-testbench-porting-guide",
      "Calm shoreline after a wave recedes, wet sand reflecting soft daylight",
      "kari Kittlaus",
    ),
  },
  {
    slug: "rfc-2026-01-reset-management-in-dv-testbenches",
    title: "RFC 2026-01 — Reset Management in DV Testbenches",
    excerpt:
      "Reset management requirements and patterns for design verification testbenches in open silicon flows.",
    publishedAt: "2026-03-27",
    sourceUrl:
      "https://github.com/pavona/pavona/blob/main/rfc/rfc-2026-01-DV-Reset-Management/rfc_2026_01_dv_reset_management.md",
    sourceLabel: "Pavona RFC",
    contentType: "article",
    coverImage: coverFor(
      "rfc-2026-01-reset-management-in-dv-testbenches",
      "Night highway under twin overpasses with synchronized streetlights vanishing into depth",
      "Griffin Wooldridge",
    ),
  },
  {
    slug: "building-scalable-systemverilog-uvm-infrastructure-open-silicon-ips",
    title:
      "Building Scalable SystemVerilog UVM Infrastructure for Open Silicon IPs",
    excerpt:
      "Patterns for scalable SystemVerilog UVM infrastructure when verifying open silicon IP blocks.",
    publishedAt: "2026-03-01",
    sourceUrl:
      "https://github.com/pavona/pavona/blob/main/doc/contributing/dv/methodology/building_scalable_system_verilog_uvm_infrastructure_for_open_silicon_ips.md",
    sourceLabel: "Pavona",
    contentType: "article",
    coverImage: coverFor(
      "building-scalable-systemverilog-uvm-infrastructure-open-silicon-ips",
      "Metal scaffolding framework against a clear sky, modular industrial structure",
      "Jan van der Wolf",
    ),
  },
  {
    slug: "comportability-in-pavona",
    title: "Comportability in Pavona",
    excerpt:
      "A guide to Pavona comportability conventions for design and verification engineers.",
    publishedAt: "2026-03-01",
    sourceUrl:
      "https://github.com/pavona/pavona/blob/main/doc/contributing/hw/comportability/README.md",
    sourceLabel: "Pavona",
    contentType: "article",
    coverImage: coverFor(
      "comportability-in-pavona",
      "Uniform tiled surface with sharp diagonal shadows forming a precise geometric grid",
      "Tim Mossholder",
    ),
  },
  {
    slug: "precision-scale-data-driven-semiconductor-engineering",
    title: "Precision at Scale: Data-Driven Semiconductor Engineering",
    excerpt:
      "Predictive and prescriptive analytics are moving silicon engineering from post-mortem analysis to forward-facing insight.",
    publishedAt: "2025-01-07",
    sourceUrl:
      "https://www.linkedin.com/pulse/precision-scale-data-driven-semiconductor-engineering-yogish-sekhar-snvye/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "precision-scale-data-driven-semiconductor-engineering",
      "Dramatic storm front over a vast sunlit field with a path leading toward the horizon",
      "Péter Kövesi",
    ),
  },
  {
    slug: "fips-compliant-secure-zeroization-for-otp",
    title: "FIPS-Compliant Secure Zeroization for OTP",
    excerpt:
      "How ZeroRISC implemented OTP memory zeroization to meet FIPS 140-3 requirements for secure silicon.",
    publishedAt: "2025-11-05",
    sourceUrl: "https://www.zerorisc.com/blog/fips-compliant-zeroization",
    sourceLabel: "zeroRISC engineering blog",
    contentType: "article",
    coverImage: coverFor(
      "fips-compliant-secure-zeroization-for-otp",
      "Charred match tip with a fading ember and rising smoke against black",
      "Tima Miroshnichenko",
    ),
  },
  {
    slug: "embracing-ai-frontier-essential-complementaries-silicon",
    title:
      "Embracing the AI Frontier — Essential Complementarities in Silicon",
    excerpt:
      "Beyond the core design flow: the complementary layers where AI meets silicon engineering practice.",
    publishedAt: "2024-12-12",
    sourceUrl:
      "https://www.linkedin.com/pulse/embracing-ai-frontier-essential-complementaries-silicon-yogish-sekhar-wdhpc/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "embracing-ai-frontier-essential-complementaries-silicon",
      "Layered sandstone strata in warm side light showing complementary geological bands",
      "Sina Rezakhani",
    ),
  },
  {
    slug: "embracing-ai-frontier-machine-learning-deep-learning",
    title:
      "Embracing the AI Frontier — Harnessing Machine Learning & Deep Learning",
    excerpt:
      "How machine learning and deep learning apply to silicon frontend design and verification workflows.",
    publishedAt: "2024-12-03",
    sourceUrl:
      "https://www.linkedin.com/pulse/embracing-ai-frontier-harnessing-machine-learning-deep-yogish-sekhar-mcxoe/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "embracing-ai-frontier-machine-learning-deep-learning",
      "Dark textured surface scattered with soft bokeh points of light suggesting layered depth",
      "Tim Mossholder",
    ),
  },
  {
    slug: "embracing-ai-frontier-lets-talk-fundamentals",
    title:
      "Embracing the AI Frontier — for Seasoned Silicon Engineering Leaders (II)",
    excerpt:
      "Foundational AI, ML, and deep learning concepts for verification engineers entering the AI frontier.",
    publishedAt: "2024-10-28",
    sourceUrl:
      "https://www.linkedin.com/pulse/embracing-ai-frontier-seasoned-silicon-engineering-leaders-sekhar-fgzpe/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "embracing-ai-frontier-lets-talk-fundamentals",
      "Abstract close-up of open book pages in soft focus, quiet study atmosphere",
      "Tima Miroshnichenko",
    ),
  },
  {
    slug: "embracing-ai-frontier-seasoned-silicon-engineering-leaders-part-1",
    title:
      "Embracing the AI Frontier — for Seasoned Silicon Engineering Leaders (I)",
    excerpt:
      "A verification engineering leader’s journey into AI — from deterministic systems to a new paradigm.",
    publishedAt: "2024-10-09",
    sourceUrl:
      "https://www.linkedin.com/pulse/embracing-ai-frontier-seasoned-silicon-engineering-leaders-sekhar-mmkxe/",
    sourceLabel: "LinkedIn",
    contentType: "article",
    coverImage: coverFor(
      "embracing-ai-frontier-seasoned-silicon-engineering-leaders-part-1",
      "Misty mountain landscape at dawn with soft atmospheric light over distant ridges",
      "Diogo Miranda",
    ),
  },
];

export function getBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogPostSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}
