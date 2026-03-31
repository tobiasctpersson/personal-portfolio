export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  value: string;
};

export type ResumeEntry = {
  title: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
};

export type ResumeSection = {
  section: string;
  entries: ResumeEntry[];
};

export const siteConfig = {
  title: "Tobias Bergdahl Persson",
  shortTitle: "TBP",
  description:
    "Personal portfolio for Tobias Bergdahl Persson, featuring original academic work, experience, and a narrative resume.",
  url: "https://example.com",
  nav: [
    { label: "Home", href: "/" },
    { label: "Resume", href: "/resume" },
    { label: "Original Works", href: "/works" },
    { label: "About", href: "/about" }
  ] satisfies NavItem[],
  footerLink: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/"
  },
  featuredWorkSlugs: ["mhar-thesis", "volatility-benchmarking"]
};

export const profile = {
  name: "Tobias Bergdahl Persson",
  headline: "Research-minded builder working across finance, data, and machine learning.",
  intro:
    "I like turning technical questions into clear systems, whether that means academic research, data products, or analytical tools. This portfolio is where I collect the work that best represents how I think and what I care about building.",
  location: "Stockholm, Sweden",
  email: "tobias@example.com",
  portrait: "/profile-mark.svg",
  focusAreas: [
    "Quantitative research and financial modelling",
    "Applied machine learning and forecasting",
    "Clear communication of complex technical work"
  ],
  about: [
    "My background sits at the intersection of quantitative analysis, software, and research communication. I enjoy the full arc of a project: framing the question, designing the method, testing the idea, and presenting the result in a way that makes sense to other people.",
    "The work collected here starts with academic projects, especially my MSc thesis and related modelling experiments. Over time, the site is designed to expand into a broader archive of professional case studies, writing, and technical explorations."
  ],
  interests: [
    "Systematic research",
    "Forecasting problems",
    "Model comparison",
    "Editorial-style technical storytelling"
  ],
  links: [
    {
      label: "Email",
      href: "mailto:tobias@example.com",
      value: "tobias@example.com"
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      value: "Professional profile"
    },
    {
      label: "GitHub",
      href: "https://github.com/",
      value: "Code and experiments"
    }
  ] satisfies SocialLink[]
};

export const resumeSections: ResumeSection[] = [
  {
    section: "Experience",
    entries: [
      {
        title: "Quantitative Research and Analytics Projects",
        organization: "Academic and applied work",
        location: "Stockholm",
        start: "2024",
        end: "Present",
        description:
          "Worked on forecasting, model comparison, and data-heavy analytical workflows with a strong focus on reproducibility and decision usefulness.",
        highlights: [
          "Built benchmark pipelines for HAR-family and tree-based volatility models.",
          "Structured experiments to compare interpretable baselines with more flexible machine learning approaches.",
          "Translated technical results into concise narratives and visual summaries."
        ]
      }
    ]
  },
  {
    section: "Education",
    entries: [
      {
        title: "MSc Thesis",
        organization: "Original research project",
        location: "Stockholm",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ]
      }
    ]
  },
  {
    section: "Achievements",
    entries: [
      {
        title: "Research Communication",
        organization: "Portfolio initiative",
        location: "Online",
        start: "2026",
        end: "Present",
        description:
          "Started building a personal archive for original work, experience, and resume material with an emphasis on clean presentation and future extensibility.",
        highlights: [
          "Designed the portfolio around structured content rather than hardcoded pages.",
          "Created reusable templates for thesis and project presentation.",
          "Set the foundation for adding future pages without redesigning the site architecture."
        ]
      }
    ]
  }
];
