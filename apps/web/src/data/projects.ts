import type { Project } from "@/types";

export const projects: Project[] = [
  // PayPal Enterprise
  {
    id: "privacy-pro",
    title: "Privacy Pro",
    tagline: "12 privacy apps. One shell. Zero monolith.",
    description:
      "Led frontend architecture for PayPal's enterprise privacy platform — consolidating 12 independent privacy applications into a unified experience via Webpack Module Federation. Designed the application shell, routing standards, authentication workflows, and independent deployment patterns.",
    role: "Frontend Architecture Lead",
    category: "enterprise",
    featuredSize: "large",
    tech: ["React", "TypeScript", "Webpack Module Federation", "Microfrontends", "OpenTelemetry", "Datadog", "SCSS", "Redux"],
    outcomes: [
      "12 privacy apps consolidated into a single shell",
      "Independent team deployments enabled via Module Federation",
      "TypeScript adoption drove compile-time validation across all apps",
    ],
    links: {},
    accent: "#4facfe",
  },
  {
    id: "dlcp",
    title: "Data Life Cycle Platform",
    tagline: "Discover and classify every byte of sensitive customer data.",
    description:
      "End-to-end ownership of an enterprise platform responsible for discovering and classifying sensitive customer data. Led a team of 5 from concept through production — building workflows for 200+ PII classifiers, interactive reporting dashboards, and modular frontend architecture.",
    role: "Lead Engineer · Team of 5",
    category: "enterprise",
    featuredSize: "wide",
    tech: ["React", "TypeScript", "Highcharts", "Redux", "SCSS", "Jenkins", "Docker"],
    outcomes: [
      "200+ PII classifiers surfaced through interactive workflows",
      "Highly interactive dashboards and reporting experiences",
      "Modular architecture enabled parallel team delivery",
    ],
    links: {},
    accent: "#00e5a0",
  },
  {
    id: "pixel",
    title: "Pixel",
    tagline: "GDPR visualization. Every data lineage, mapped.",
    description:
      "Built advanced React dashboards visualizing PayPal's enterprise data landscape — storage systems, databases, and third-party integrations. Created interactive data lineage and mapping experiences using Highcharts and custom frontend libraries.",
    role: "Frontend Engineer",
    category: "enterprise",
    featuredSize: "standard",
    tech: ["React", "Highcharts", "JavaScript", "SCSS"],
    outcomes: [
      "Interactive data lineage visualization across enterprise systems",
      "Third-party integration mapping for GDPR compliance",
    ],
    links: {},
    accent: "#7b2fff",
  },
  {
    id: "governance",
    title: "Governance Platform",
    tagline: "Reporting and governance at enterprise scale.",
    description:
      "Developed reporting, folder management, and search/filtering capabilities for PayPal's enterprise governance platform. Built scalable experiences handling large datasets with performant UI patterns.",
    role: "Frontend Engineer",
    category: "enterprise",
    featuredSize: "standard",
    tech: ["React", "TypeScript", "Redux", "Harness", "SCSS"],
    outcomes: [
      "Scalable search and filtering across large governance datasets",
      "Reporting workflows for enterprise compliance teams",
    ],
    links: {},
    accent: "#ff6b35",
  },

  // Side Projects
  {
    id: "algo-visualizer",
    title: "Algo Visualizer",
    tagline: "Step-through Python in the browser. No server.",
    description:
      "100% client-side Python interpreter with step-by-step execution, variable inspection, and animated data-structure rendering. Hand-built interpreter — no AI, no APIs.",
    role: "Creator",
    category: "open-source",
    featuredSize: "wide",
    tech: ["Next.js", "TypeScript", "CodeMirror", "Custom interpreter"],
    outcomes: [
      "Python subset interpreter written from scratch in TypeScript",
      "Zero-latency stepping — every frame computed locally",
    ],
    links: { github: "https://github.com/mithun9421" },
    accent: "#4facfe",
  },
  {
    id: "rendering-lab",
    title: "React Rendering Lab",
    tagline: "15 interactive lessons on how React actually renders",
    description:
      "An interactive learning lab walking through reconciliation, fiber, concurrent rendering, streaming SSR, RSC, and PPR — each with a live profiler dock and custom visualization engine.",
    role: "Creator",
    category: "open-source",
    featuredSize: "standard",
    tech: ["Next.js 15", "React 19", "Custom profiler"],
    outcomes: ["Custom teaching engine + visualization primitives"],
    links: { github: "https://github.com/mithun9421/react-rendering-lab" },
    accent: "#7b2fff",
  },
  {
    id: "annocraft",
    title: "AnnoCraft UI",
    tagline: "A component library with opinions",
    description:
      "Headless-first React component library with a live preview app — inputs, tabs, toasts, toggles — built for keyboard navigation and theming from day one.",
    role: "Creator",
    category: "open-source",
    featuredSize: "standard",
    tech: ["React", "TypeScript", "Tailwind"],
    outcomes: ["Accessible primitives with zero runtime styling deps"],
    links: { github: "https://github.com/mithun9421" },
    accent: "#00e5a0",
  },
];

export const projectFilters: Array<{ id: "all" | Project["category"]; label: string }> = [
  { id: "all", label: "All" },
  { id: "enterprise", label: "Enterprise" },
  { id: "open-source", label: "Side Projects" },
  { id: "product", label: "Product" },
  { id: "infrastructure", label: "Infrastructure" },
];
