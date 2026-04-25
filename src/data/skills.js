import {
  Code2,
  Database,
  Cpu,
  Cloud,
  Layers,
  Figma,
  Globe,
  Accessibility,
  Brain,
  MonitorSmartphone,
} from "lucide-react";

export const skillIconsMap = {
  "React.js": Code2,
  TypeScript: Code2,
  "UI/UX Design": MonitorSmartphone,
  Figma: Figma,
  "REST APIs": Globe,
  GCP: Cloud,
  BigQuery: Database,
  Python: Cpu,
  "WCAG Accessibility": Accessibility,
  "Prompt Engineering": Brain,
  "LLM APIs": Brain,
  "RAG Concepts": Layers,
  "Responsive Design": MonitorSmartphone,
  "HTML5 / CSS3": Code2,
};

export const skillGroups = [
  {
    radius: 140,
    speed: 12,
    skills: ["React.js", "TypeScript", "HTML5 / CSS3", "Responsive Design"],
  },
  {
    radius: 220,
    speed: 18,
    skills: ["REST APIs", "GCP", "BigQuery", "Python"],
  },
  {
    radius: 300,
    speed: 25,
    skills: [
      "UI/UX Design",
      "Figma",
      "WCAG Accessibility",
      "Prompt Engineering",
      "LLM APIs",
      "RAG Concepts",
    ],
  },
];

export const allSkills = [
  "React.js",
  "TypeScript",
  "UI/UX Design",
  "Figma",
  "REST APIs",
  "GCP",
  "BigQuery",
  "Python",
  "WCAG Accessibility",
  "Prompt Engineering",
  "LLM APIs",
  "RAG Concepts",
  "Responsive Design",
  "HTML5 / CSS3",
];
