import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "exp-paypal",
    company: "PayPal",
    role: "Senior Software Engineer",
    period: { start: "Jan 2019", end: "Present" },
    location: "Chennai, India",
    type: "full-time",
    summary:
      "Led frontend engineering across six enterprise platforms — privacy, governance, compliance, reporting, and data discovery — with full ownership of architecture, a team of five engineers, and production observability instrumentation.",
    impact: [
      {
        metric: "Privacy Pro",
        description:
          "Consolidated 12 independent privacy apps into a unified shell via Webpack Module Federation, eliminating monolithic deployment bottlenecks",
      },
      {
        metric: "Data Life Cycle Platform",
        description:
          "Led a team of 5 to build a discovery platform supporting 200+ PII classifiers from concept through production rollout",
      },
      {
        metric: "CI/CD",
        description:
          "Streamlined Jenkins + Docker build pipelines, reducing build duration from ~60 minutes to 35–40 minutes",
      },
      {
        metric: "Observability",
        description:
          "Implemented OpenTelemetry + Datadog across all frontend applications with custom metrics, RUM, and distributed tracing",
      },
    ],
    techStack: [
      "React",
      "TypeScript",
      "Webpack Module Federation",
      "Microfrontends",
      "OpenTelemetry",
      "Datadog",
      "Highcharts",
      "Redux",
      "SCSS",
      "Jenkins",
      "Harness",
      "Docker",
      "Kubernetes",
    ],
    current: true,
  },
  {
    id: "exp-bny",
    company: "BNY Mellon",
    role: "Software Engineer",
    period: { start: "Jun 2017", end: "Jan 2019" },
    location: "Chennai, India",
    type: "full-time",
    summary:
      "Served as UI Lead on Authentify and the Escrow Management System, drove a Linux-to-cloud infrastructure migration for WM Service Delivery Forms, and built smoke testing workflows integrated into CI pipelines.",
    impact: [
      {
        metric: "Authentify",
        description:
          "UI Lead — delivered interface enhancements and designed smoke testing workflows integrated into the CI pipeline",
      },
      {
        metric: "WM Service Delivery",
        description:
          "Migrated application from Linux infrastructure to cloud, authored Docker configs and deployment artifacts",
      },
    ],
    techStack: ["React", "JavaScript", "HTML/CSS", "Docker", "Java", "Spring"],
  },
  {
    id: "exp-inautix",
    company: "iNautix Technologies",
    role: "Software Engineering Intern",
    period: { start: "Jan 2017", end: "Apr 2017" },
    location: "Chennai, India",
    type: "contract",
    summary:
      "Built full-stack web applications including a PG Locator and Cab Service platform during internship training. Recognized as one of the best performers in the cohort.",
    impact: [
      {
        metric: "Best Coder",
        description: "Recognized as top performer across the internship cohort",
      },
    ],
    techStack: ["JavaScript", "HTML/CSS", "Java", "Spring", "SQL"],
  },
];
