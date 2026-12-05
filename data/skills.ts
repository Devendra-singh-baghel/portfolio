export interface SkillGroup {
  name: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React",
      "Redux Toolkit",
      "React Router",
      "React Hook Form",
      "Tailwind CSS",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST API design",
      "PostgreSQL",
      "Sequelize ORM",
      "MongoDB",
      "Mongoose",
      "JWT authentication",
      "Bcrypt",
      "Razorpay",
    ],
  },
  {
    name: "Tools and platforms",
    skills: [
      "Git",
      "GitHub",
      "Cloudinary",
      "Vite",
      "Vercel",
      "Render",
      "MongoDB Atlas",
      "VS Code",
      "Claude",
      "Antigravity",
    ],
  },
  {
    name: "Currently learning",
    skills: ["Next.js", "TypeScript"],
  },
] as const;
