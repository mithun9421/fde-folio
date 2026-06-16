import type { Skill, SkillCategory } from "@/types";

export const skillCategories: Array<{ id: SkillCategory; label: string; color: string }> = [
  { id: "language", label: "Languages", color: "#4facfe" },
  { id: "frontend", label: "Frontend", color: "#00f2fe" },
  { id: "visualization", label: "Visualization & UI", color: "#ff6b35" },
  { id: "observability", label: "Observability", color: "#00e5a0" },
  { id: "infrastructure", label: "DevOps & Cloud", color: "#7b2fff" },
  { id: "backend", label: "Backend", color: "#e8f4fd" },
];

export const skills: Skill[] = [
  // Languages
  { id: "ts", name: "TypeScript", category: "language", proficiency: 5, relatedSkills: ["react", "webpack-mfe"] },
  { id: "js", name: "JavaScript (ES6+)", category: "language", proficiency: 5, relatedSkills: ["react", "ts"] },
  { id: "html-css", name: "HTML5 / CSS3", category: "language", proficiency: 5, relatedSkills: ["scss", "react"] },
  { id: "scss", name: "SCSS", category: "language", proficiency: 5, relatedSkills: ["html-css"] },
  { id: "java", name: "Java", category: "language", proficiency: 3, relatedSkills: ["spring"] },

  // Frontend
  { id: "react", name: "React.js", category: "frontend", proficiency: 5, relatedSkills: ["ts", "redux", "nextjs"] },
  { id: "redux", name: "Redux", category: "frontend", proficiency: 5, relatedSkills: ["react", "ts"] },
  { id: "nextjs", name: "Next.js", category: "frontend", proficiency: 4, relatedSkills: ["react"] },
  { id: "webpack-mfe", name: "Webpack Module Federation", category: "frontend", proficiency: 5, relatedSkills: ["microfrontends", "ts"] },
  { id: "microfrontends", name: "Microfrontends", category: "frontend", proficiency: 5, relatedSkills: ["webpack-mfe", "react"] },
  { id: "design-systems", name: "Design Systems", category: "frontend", proficiency: 4, relatedSkills: ["react", "scss"] },
  { id: "perf-opt", name: "Bundle Optimization", category: "frontend", proficiency: 4, relatedSkills: ["webpack-mfe"] },

  // Visualization
  { id: "highcharts", name: "Highcharts", category: "visualization", proficiency: 5, relatedSkills: ["react", "data-viz"] },
  { id: "threejs", name: "Three.js", category: "visualization", proficiency: 3, relatedSkills: ["data-viz"] },
  { id: "data-viz", name: "Data Visualization", category: "visualization", proficiency: 5, relatedSkills: ["highcharts", "dashboards"] },
  { id: "dashboards", name: "Dashboard Design", category: "visualization", proficiency: 5, relatedSkills: ["data-viz", "highcharts"] },

  // Observability
  { id: "otel", name: "OpenTelemetry", category: "observability", proficiency: 5, relatedSkills: ["datadog", "tracing"] },
  { id: "datadog", name: "Datadog", category: "observability", proficiency: 5, relatedSkills: ["otel"] },
  { id: "rum", name: "Real User Monitoring", category: "observability", proficiency: 4, relatedSkills: ["datadog", "otel"] },
  { id: "tracing", name: "Distributed Tracing", category: "observability", proficiency: 4, relatedSkills: ["otel", "datadog"] },

  // Infrastructure
  { id: "docker", name: "Docker", category: "infrastructure", proficiency: 4, relatedSkills: ["k8s", "jenkins"] },
  { id: "k8s", name: "Kubernetes", category: "infrastructure", proficiency: 3, relatedSkills: ["docker"] },
  { id: "jenkins", name: "Jenkins", category: "infrastructure", proficiency: 4, relatedSkills: ["harness", "docker"] },
  { id: "harness", name: "Harness", category: "infrastructure", proficiency: 4, relatedSkills: ["jenkins"] },

  // Backend
  { id: "nodejs", name: "Node.js", category: "backend", proficiency: 4, relatedSkills: ["ts", "mongodb"] },
  { id: "spring", name: "Spring", category: "backend", proficiency: 3, relatedSkills: ["java", "sql"] },
  { id: "mongodb", name: "MongoDB", category: "backend", proficiency: 3, relatedSkills: ["nodejs"] },
  { id: "sql", name: "SQL / Oracle", category: "backend", proficiency: 3, relatedSkills: ["spring"] },
  { id: "rest-apis", name: "REST APIs", category: "backend", proficiency: 5, relatedSkills: ["nodejs", "ts"] },
];
