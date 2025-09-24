export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  logo?: string;
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    company: "Tech Company",
    role: "Software Engineer Intern",
    start: "Jun 2023",
    end: "Sep 2023",
    achievements: [
      "Built features in React/Next.js improving UX and performance",
      "Collaborated with backend team to design REST APIs",
      "Wrote unit/integration tests and CI workflows",
    ],
  },
  {
    company: "BrontoBrains",
    role: "Software Engineer",
    start: "Feb 2024",
    end: "Present",
    achievements: [
      "Developing scalable web applications using React, Next.js, and TypeScript",
      "Collaborating with cross-functional teams to deliver client projects",
      "Implementing CI/CD pipelines and ensuring code quality through testing",
      "Optimizing performance and user experience across multiple platforms",
    ],
  },
];
