export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  value: string;
};

export type ResumeLogo = {
  src: string;
  alt: string;
  variant?: "wide" | "square" | "compact" | "seb" | "arkwright" | "nordea";
};

export type ResumeEntry = {
  title: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
  logo?: ResumeLogo;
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
    { label: "Curriculum Vitae", href: "/resume" },
    { label: "Original Works", href: "/works" },
    { label: "Travel Record", href: "/countries-visited" },
    { label: "About", href: "/about" }
  ] satisfies NavItem[],
  footerLink: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tobias-ct-persson-759207218"
  },
  featuredWorkSlugs: ["mhar-thesis", "robustness-of-return-predictability"]
};

export const profile = {
  name: "Tobias Bergdahl Persson",
  headline: "Research-minded builder",
  intro:
    "I like turning technical questions into clear systems, whether that means academic research, data products, or analytical tools. This portfolio is where I collect the work that best represents how I think and what I care about building.",
  homeDescription: [
    "I am a Stockholm-based finance student with a strong interest in investing, quantitative analysis, and the kind of technical work that turns ambiguity into something measurable.",
    "Across internships, research projects, and independent work, I tend to gravitate toward problems that reward rigor, judgment, and clear communication. This site is where those threads come together."
  ],
  location: "Stockholm, Sweden",
  email: "tobias.ct.persson@outlook.com",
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
      href: "mailto:tobias.ct.persson@outlook.com",
      value: "tobias.ct.persson@outlook.com"
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/tobias-ct-persson-759207218",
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
    section: "Education",
    entries: [
      {
        title: "Stockholm School of Economics",
        organization: "MSc in Finance",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description: "",
        highlights: []
      },
      {
        title: "KTH Royal Institute of Technology",
        organization: "Courses in BSc in Engineering Physics",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description: "",
        highlights: []
      },
      {
        title: "Stockholm School of Economics",
        organization: "BSc in Business & Economics",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description: "",
        highlights: []
      },
      {
        title: "Nanyang Technological University",
        organization: "Exchange Studies, School of Computer Science & Engineering",
        location: "Singapore",
        start: "2025",
        end: "2026",
        description: "",
        highlights: []
      }
    ]
  },
  {
    section: "Experience",
    entries: [
      {
        title: "Norvestor",
        organization: "Investment Intern · Nordic Mid-market Private Equity",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ],
        logo: {
          src: "/logos/norvestor.png",
          alt: "Norvestor logo",
          variant: "wide"
        }
      },
      {
        title: "SEB Corporate Finance",
        organization: "Investment Banking Intern · Nordic M&A",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ],
        logo: {
          src: "/logos/seb-corporate-finance.png",
          alt: "SEB Corporate Finance logo",
          variant: "seb"
        }
      },
      {
        title: "Arkwright Consulting",
        organization: "Associate Intern · Management Consulting",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ],
        logo: {
          src: "/logos/arkwright.svg",
          alt: "Arkwright Consulting logo",
          variant: "arkwright"
        }
      },
      {
        title: "Nordic Real Estate Partners",
        organization: "Investment Intern · Real Estate Private Equity",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ],
        logo: {
          src: "/logos/nrep.png",
          alt: "Nordic Real Estate Partners logo",
          variant: "wide"
        }
      },
      {
        title: "Nordea",
        organization: "Summer Analyst · LC&I and Corporate Banking",
        location: "Stockholm, Sweden",
        start: "2025",
        end: "2026",
        description:
          "Completed a thesis centered on realized volatility forecasting and MHAR-style feature construction, with an emphasis on empirical comparison and practical forecasting quality.",
        highlights: [
          "Designed a reproducible data preparation and modelling workflow.",
          "Compared benchmark and tree-based model families.",
          "Produced a thesis artifact that can be presented both academically and to non-specialist readers."
        ],
        logo: {
          src: "/logos/nordea.png",
          alt: "Nordea logo",
          variant: "nordea"
        }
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
