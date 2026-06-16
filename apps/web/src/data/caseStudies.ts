import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "case-01",
    index: "01",
    client: "PayPal · Privacy Engineering",
    industry: "Fintech / Regulatory",
    timeToResolve: "Ongoing",
    quote:
      "Twelve teams. Twelve apps. Twelve deployment pipelines. Every change needs twelve sign-offs.",
    problem:
      "PayPal's privacy surface had grown organically into 12 independent applications — each with its own deployment pipeline, auth flow, routing logic, and UI language. No single team owned the user experience end to end. Every shared component change became a coordination tax across 12 codebases.",
    actions:
      "Introduced Webpack Module Federation as the architectural foundation. Designed an application shell that owned routing, authentication, and shared dependencies — while letting each of the 12 teams retain full autonomy over their own module. Defined federation standards for versioning, lazy loading, and shared library consumption. Led TypeScript adoption across all apps to enforce contracts at compile time rather than at runtime.",
    outcome:
      "Twelve apps running as one. Each team deploys independently on their own cycle — no more coordinated release windows. Shared dependency optimization reduced unnecessary bundle downloads. OpenTelemetry instrumentation gave the first unified observability picture across all 12 privacy surfaces.",
    techUsed: ["React", "TypeScript", "Webpack Module Federation", "OpenTelemetry", "Datadog", "Redux"],
    impact: [
      { metric: "Apps unified", delta: "12 → 1 shell" },
      { metric: "Deploy cycles", delta: "Coordinated → independent" },
    ],
  },
  {
    id: "case-02",
    index: "02",
    client: "PayPal · Data Privacy",
    industry: "Fintech / Data Compliance",
    timeToResolve: "12 months",
    quote:
      "Five engineers. A greenfield platform. A deadline that wasn't moving.",
    problem:
      "PayPal needed an enterprise platform to discover, classify, and manage sensitive customer data — supporting 200+ PII classifiers across the organization. The mandate was clear. The architecture wasn't. There was no existing codebase, no established patterns, and a team of five waiting for technical direction.",
    actions:
      "Started with architecture, not code. Defined a modular frontend structure so each engineer could own a domain without stepping on others. Set up CI/CD pipelines early so integration pain surfaced in week one, not week ten. Built the data discovery and classification workflows iteratively, running weekly syncs with backend teams to unblock dependencies before they became blockers. Owned the dashboard and reporting layer personally — Highcharts-heavy, data-intensive, performance-critical.",
    outcome:
      "Platform shipped to production. 200+ PII classifiers surfaced through interactive discovery workflows. The modular architecture meant new classifier types could be onboarded without touching the core — a decision that paid off three times in the first year.",
    techUsed: ["React", "TypeScript", "Highcharts", "Redux", "SCSS", "Jenkins", "Docker"],
    impact: [
      { metric: "Classifiers", delta: "200+ surfaced" },
      { metric: "Team delivery", delta: "Concept → production" },
    ],
  },
  {
    id: "case-03",
    index: "03",
    client: "PayPal · Product Stakeholders",
    industry: "Fintech / Privacy",
    timeToResolve: "5 days",
    quote:
      "We need something to show by Thursday. Real interactions. Not slides.",
    problem:
      "A privacy incident management concept — RAPID — needed validation before any full investment. Stakeholders wanted a working multi-page prototype with real interactions, not wireframes. The timeline was Thursday. It was Monday.",
    actions:
      "Scoped to the critical path: the incident reporting flow, the triage view, and the resolution workflow. Built reusable React components from day one — not throwaway prototype code — so the work could carry into production if the concept passed. Ran a 30-minute stakeholder session each afternoon to validate direction and adjust the next day's build.",
    outcome:
      "Multi-page interactive prototype delivered on Thursday. Stakeholders validated the core workflow on day five. The concept passed review, full engineering investment was approved, and the component patterns from the prototype were carried directly into the production codebase.",
    techUsed: ["React", "JavaScript", "SCSS", "REST APIs"],
    impact: [
      { metric: "Prototype", delta: "Shipped in 5 days" },
      { metric: "Outcome", delta: "Full product greenlit" },
    ],
  },
];
