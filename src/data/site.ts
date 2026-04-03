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
  variant?: "wide" | "square" | "compact" | "seb" | "arkwright" | "nordea" | "sse" | "kth" | "ntu" | "wellvector";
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
  title: "Tobias Carl Thomas Bergdahl Persson",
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
        start: "Aug 2023",
        end: "Jun 2026",
        description: "",
        highlights: ["Corporate Finance, Empirical Finance, and Asset Pricing"],
        logo: {
          src: "/logos/sse.png",
          alt: "Stockholm School of Economics logo",
          variant: "sse"
        }
      },
      {
        title: "KTH Royal Institute of Technology",
        organization: "Courses in BSc in Engineering Physics",
        location: "Stockholm, Sweden",
        start: "Aug 2023",
        end: "Jun 2026",
        description: "",
        highlights: ["Thermodynamics, Experimental Physics, and Classical Physics"],
        logo: {
          src: "/logos/kth.png",
          alt: "KTH Royal Institute of Technology logo",
          variant: "kth"
        }
      },
      {
        title: "Stockholm School of Economics",
        organization: "BSc in Business & Economics",
        location: "Stockholm, Sweden",
        start: "Aug 2020",
        end: "Jun 2023",
        description: "",
        highlights: ["Data Analytics, Accounting, and Macroeconomics"],
        logo: {
          src: "/logos/sse.png",
          alt: "Stockholm School of Economics logo",
          variant: "sse"
        }
      },
      {
        title: "Nanyang Technological University",
        organization: "Exchange Studies, School of Computer Science & Engineering",
        location: "Singapore",
        start: "Aug 2022",
        end: "Dec 2022",
        description: "",
        highlights: ["Artificial Intelligence, Python, and C-Programming"],
        logo: {
          src: "/logos/ntu.png",
          alt: "Nanyang Technological University logo",
          variant: "ntu"
        }
      }
    ]
  },
  {
    section: "Experience",
    entries: [
      {
        title: "Wellvector",
        organization: "AI Engineering Intern · AI Start-up for Automation Workflows in Oil & Gas",
        location: "Stockholm, Sweden",
        start: "Jun 2026",
        end: "Aug 2026",
        description:
          "Wellvector is a Nordic AI startup developing LLM-driven solutions to transform unstructured oil and gas well data into structured, actionable insights for engineering and decision-making.",
        highlights: [
          "Will develop and deploy LLM-powered pipelines to extract, structure, and query unstructured well data.",
          "Will build scalable ML solutions for decision support, leveraging RAG and data pipelines.",
          "Will collaborate cross-functionally with engineers and domain experts to translate complex petroleum workflows into AI-driven solutions, ensuring high accuracy, usability, and business impact."
        ],
        logo: {
          src: "/logos/wellvector.png",
          alt: "Wellvector logo",
          variant: "wellvector"
        }
      },
      {
        title: "Norvestor",
        organization: "Investment Intern · Nordic Mid-market Private Equity",
        location: "Stockholm, Sweden",
        start: "Oct 2025",
        end: "Jan 2026",
        description:
          "Norvestor is a Nordic private equity firm managing approximately EUR 5.4 billion in assets, focused on investing in mid-market companies known as the most active buy-and-build investor in the Nordics.",
        highlights: [
          "Assisted investment professionals in evaluating and underwriting new buyout and growth opportunities.",
          "Built a complex precedent transaction analysis model rolled-out to the deal team.",
          "Developed a European M&A expansion pipeline for a portfolio company, producing a shortlist of 300 companies across three major European markets in just five days."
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
        start: "Aug 2025",
        end: "Oct 2025",
        description:
          "SEB Corporate Finance is a leading Nordic investment banking advisory unit providing strategic advice on mergers and acquisitions, equity and debt capital markets, and other financial transactions to corporate and institutional clients.",
        highlights: [
          "Supported execution of M&A and IPO transactions through underwriting and preparation of client materials.",
          "Engaged with a Managing Director and VP on a high-profile M&A mandate for a major Swedish corporation.",
          "Primary author of a 150-page Information Memorandum for a major global Swedish corporation, working directly with the client and coordinating across multiple investment banks."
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
        start: "Mar 2025",
        end: "May 2025",
        description:
          "Arkwright Consulting is a Nordic management consulting firm that advises leading corporations and private equity clients on strategy, growth, digital transformation, and performance improvement.",
        highlights: [
          "Collaborated with senior consultants to develop and refine CDDs, business models, and financial projections.",
          "Independently led a project later featured in national media, including TV4 Nyhetsmorgon and Dagens Industri.",
          "Synthesized a concrete 120-page 2030 business plan for a major Swedish insurance company."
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
        start: "Aug 2024",
        end: "Dec 2024",
        description:
          "Nordic Real Estate Partners (NREP) is a leading real estate private equity investor, overseeing approximately EUR 19-20 billion in AUM and specializing in sustainable urban development and innovative property investments.",
        highlights: [
          "Managed underwriting modeling, market analysis, and participated in different stages of deal-making.",
          "Facilitated market research by developing a statistical model in MS Excel and VBA to forecast supply and demand.",
          "Mapped out all ~100 PE real estate investors in the Nordic region and their holdings to analyze potential entry opportunities."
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
        start: "Jul 2023",
        end: "Sep 2023",
        description:
          "Nordea LC&I and Corporate Banking is the corporate banking arm of Nordea that provides large corporates and institutional clients with lending, transaction banking, and tailored financial solutions across the Nordic region.",
        highlights: [
          "Computed Nordea's total Scope 3 emissions through diligent analysis across ~20 main industries.",
          "Spearheaded research and data collection, enhancing research efficiency by 6x compared to previous year.",
          "Developed frameworks to quantify financed emissions, aligned with regulatory standards (e.g. PCAF / EU taxonomy)."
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
    section: "Extracurricular Activities",
    entries: [
      {
        title: "Stanford University",
        organization: "Machine Learning Specialization",
        location: "Remote program",
        start: "Jun 2024",
        end: "Present",
        description:
          "Building and training predictive and classification models with NumPy and Scikit-Learn.",
        highlights: []
      },
      {
        title: "Ax:son Johnson Foundation’s Course in Applied History",
        organization: "Published Author",
        location: "Cambridge, United Kingdom\nWashington D.C, United States",
        start: "Jan 2023",
        end: "Jun 2023",
        description:
          "Honored to be amongst 10 selected students to participate in seminars at Cambridge University and the Henry Kissinger Center at Johns Hopkins University SAIS, Washington, D.C. Published author of an anthology in Applied History.",
        highlights: []
      },
      {
        title: "Stockholm Student Investment Fund",
        organization: "Equity Research Analyst",
        location: "Stockholm, Sweden",
        start: "Aug 2021",
        end: "Jun 2021",
        description:
          "Part of the Real Estate sector team, analyzing and synthesizing pitch material for SBB and Sagax, two prominent real estate operators in Sweden.",
        highlights: []
      }
    ]
  },
  {
    section: "Achievements",
    entries: [
      {
        title: "Skandia Theses Award 2023",
        organization: "Skandia Best Bachelor Thesis",
        location: "",
        start: "2023",
        end: "",
        description:
          "Recipient of the Skandia Theses Award 2023, awarded approximately 10,000 SEK.",
        highlights: []
      },
      {
        title: "Rotary Rocket of 2020",
        organization: "Rotary Foundation",
        location: "",
        start: "2020",
        end: "",
        description:
          "Awarded the Rotary Rocket of 2020 by the Rotary Foundation for outstanding academic performance.",
        highlights: []
      }
    ]
  },
  {
    section: "Technical Skills",
    entries: [
      {
        title: "Programming Skills",
        organization: "Advanced to intermediate proficiency",
        location: "",
        start: "",
        end: "",
        description:
          "Ranked from strongest to supporting languages across quantitative work, product prototyping, and implementation.",
        highlights: ["Python", "R", "C", "HTML", "CSS", "VBA", "Prolog"]
      },
      {
        title: "Future-Proof Capabilities",
        organization: "AI-native development workflows",
        location: "",
        start: "",
        end: "",
        description:
          "Tooling used to accelerate research, coding, synthesis, and iterative execution.",
        highlights: ["Codex", "Claude Code"]
      },
      {
        title: "Financial Data Platform Expertise",
        organization: "Research and market-intelligence platforms",
        location: "",
        start: "",
        end: "",
        description:
          "Core systems used for screening, company analysis, market research, and valuation support.",
        highlights: ["Bloomberg", "Factset", "Valu8", "Retriever"]
      }
    ]
  }
];
