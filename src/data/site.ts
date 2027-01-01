export const site = {
  name: "Nwakor Uche",
  shortName: "NU",
  title: "Full-Stack Software Developer | Blockchain & Web3 Specialist",
  roleShort: "Full-Stack Developer · Blockchain & Web3",
  intro:
    "I build scalable web applications and blockchain-powered solutions, combining full-stack engineering with decentralised technologies to solve real-world problems.",
  email: "nwakoruche192@gmail.com", // Public profile email on github.com/uche102
  github: "https://github.com/uche102",
  /** Confirmed LinkedIn profile; override with NEXT_PUBLIC_LINKEDIN_URL if it changes. */
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/nwakor-u-6a7081285/",
  cvUrl: "/cv/nwakor-uche-cv.pdf",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  availability: "Open to engineering roles, contracts & ecosystem collaborations",
  nav: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "GitHub", href: "/#github" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
