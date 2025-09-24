export type Project = {
  title: string;
  description: string;
  stack: string[];
  image?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "AI-Driven Chronic Disease Management System",
    description:
      "React Native app with Flask APIs and Firestore enabling patient monitoring and AI insights.",
    stack: ["React Native", "Flask", "Firestore", "TensorFlow"],
    github: "https://github.com/your-github/ai-disease-management",
  },
  {
    title: "E-commerce Store",
    description: "Next.js store with Stripe payments and responsive UI.",
    stack: ["Next.js", "Stripe", "Tailwind", "PostgreSQL"],
    github: "https://github.com/your-github/next-ecommerce",
  },
  {
    title: "Chatbot App",
    description: "React Native chatbot using OpenAI with voice support.",
    stack: ["React Native", "OpenAI", "Expo", "Voice"],
  },
  {
    title: "ML CKD Classifier",
    description: "Python/TensorFlow model trained on Kaggle CKD dataset.",
    stack: ["Python", "TensorFlow", "scikit-learn"],
    github: "https://github.com/your-github/ckd-classifier",
  },
];


