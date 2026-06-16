import type { PersonalMeta } from "@/types";

export const meta: PersonalMeta = {
  name: { first: "Mithun", last: "Muraleedharan", initials: "M.M" },
  title: "Senior Software Engineer · Frontend Engineering Lead",
  roles: [
    "Senior Software Engineer",
    "Frontend Engineering Lead",
    "Microfrontend Architect",
    "Enterprise UI Platform Builder",
    "OpenTelemetry Implementor",
  ],
  tagline:
    "I turn compliance mandates and governance requirements into interfaces people actually want to use.",
  bio: [
    "Senior Software Engineer at PayPal with 8+ years specializing in Frontend Engineering, Enterprise UI Platforms, and Microfrontend Architecture.",
    "Led frontend delivery across 6 enterprise platforms — from consolidating 12 privacy apps via Webpack Module Federation to building a 200+ PII classifier discovery platform, with full ownership of architecture, team mentorship, and production observability.",
  ],
  philosophy: {
    lead: "Privacy isn't a feature.",
    emphasis: "It's architecture.",
  },
  location: "Chennai, India",
  availability: "open-to-offers",
  links: {
    email: "mithunmuralee94@gmail.com",
    github: "https://github.com/mithun9421",
    linkedin: "https://www.linkedin.com/in/mithun-muraleedharan/",
    resume: "/resume.pdf",
  },
  metrics: [
    { value: 8, suffix: "+", label: "Years of experience" },
    { value: 12, label: "Enterprise platforms shipped" },
    { value: 5, label: "Engineers led" },
    { value: 40, suffix: "%", label: "CI/CD build time cut" },
    { value: 6900, prefix: "#", label: "CSS Battle global rank" },
  ],
};
