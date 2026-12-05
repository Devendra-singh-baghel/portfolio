export interface ProjectLink {
  label: string;
  url: string;
  ariaLabel: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  stack: readonly string[];
  note?: string;
  description: readonly string[];
  image: {
    src: string;
    alt: string;
  };
  links: readonly ProjectLink[];
}

export const projects: readonly Project[] = [
  {
    id: "nexcart",
    title: "NexCart",
    subtitle: "E-Commerce Store",
    period: "March 2026 to November 2026",
    stack: [
      "React 19",
      "Redux Toolkit",
      "Node.js",
      "Express 5",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Cloudinary",
      "Vercel",
      "Render",
    ],
    description: [
      "Built a full-stack e-commerce platform with 30+ REST APIs covering product catalog (search, filter, sort, pagination), cart, multi-step checkout, order management, reviews and an admin dashboard.",
      "Implemented JWT access/refresh token auth in httpOnly cookies, bcrypt hashing, role-based access control, and email-based password reset with expiring SHA-256 tokens.",
      "Designed secure order flow with server-side price, 18% GST and shipping calculation, stock validation and restoration on cancellation, and Razorpay payments with HMAC-SHA256 signature verification.",
      "Deployed on Vercel + Render + MongoDB Atlas with Cloudinary media storage and a dual-provider (SMTP/Brevo) email service; documented architecture, API and DB schema.",
    ],
    image: {
      src: "/images/nexcart.webp",
      alt: "Screenshot of NexCart E-Commerce platform",
    },
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Devendra-singh-baghel/mern-e-commerce",
        ariaLabel: "NexCart on GitHub",
      },
      {
        label: "Live",
        url: "https://nexcart-devendra.vercel.app",
        ariaLabel: "NexCart live website",
      },
    ],
  },
  {
    id: "studysync",
    title: "StudySync",
    subtitle: "Collaborative E-Learning Platform",
    period: "April 2025 to July 2025",
    stack: [
      "MERN",
      "Redux Toolkit",
      "Tailwind CSS",
      "Axios",
      "JWT",
      "Bcrypt",
      "Cloudinary",
      "Multer",
    ],
    description: [
      "Full-stack e-learning platform for notes sharing, doubt discussions, quizzes and user profiles.",
      "RESTful APIs with Express.js, MongoDB schemas with Mongoose, custom middleware for authentication guards and centralized error handling.",
      "15+ reusable React components with Redux Toolkit for global state.",
    ],
    image: {
      src: "/images/studysync.webp",
      alt: "Screenshot of StudySync Collaborative E-Learning platform",
    },
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Devendra-singh-baghel/studysync",
        ariaLabel: "StudySync on GitHub",
      },
    ],
  },
  {
    id: "mealmate",
    title: "MealMate",
    subtitle: "Recipe Finder",
    period: "Aug 2025 to Sept 2025",
    stack: [
      "React.js",
      "React Router",
      "Tailwind CSS",
      "TheMealDB API",
      "EmailJS",
      "Vite",
      "Vercel",
    ],
    description: [
      "Responsive, mobile-first recipe discovery app with ingredient or meal-name search, localStorage favorites and category filtering.",
    ],
    image: {
      src: "/images/mealmate.webp",
      alt: "Screenshot of MealMate Recipe Finder application",
    },
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Devendra-singh-baghel/MealMate-RecipeFinder",
        ariaLabel: "MealMate on GitHub",
      },
      {
        label: "Live",
        url: "https://mealmate-recipe-finder.vercel.app/",
        ariaLabel: "MealMate live website",
      },
    ],
  },
] as const;
