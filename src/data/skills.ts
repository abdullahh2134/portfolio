export type Skill = { name: string; icon?: string; level: number };

export const skills = {
  frontend: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 85 },
    { name: "Tailwind CSS", level: 90 },
  ] as Skill[],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 80 },
    { name: "Firebase", level: 75 },
    { name: "REST APIs", level: 85 },
    { name: "GraphQL", level: 60 },
  ] as Skill[],
  databases: [
    { name: "MongoDB", level: 80 },
    { name: "PostgreSQL", level: 70 },
    { name: "MySQL", level: 70 },
  ] as Skill[],
  devops: [
    { name: "GitHub", level: 90 },
    { name: "Docker", level: 60 },
    { name: "Vercel", level: 85 },
    { name: "Linux", level: 70 },
  ] as Skill[],
  ai: [
    { name: "Python", level: 80 },
    { name: "TensorFlow", level: 65 },
    { name: "Scikit-learn", level: 75 },
    { name: "Pandas", level: 80 },
    { name: "NumPy", level: 80 },
  ] as Skill[],
};


