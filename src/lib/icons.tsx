import {
  siCplusplus,
  siCss,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJest,
  siJsonwebtokens,
  siMongodb,
  siMongoose,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPython,
  siReact,
  siRender,
  siScikitlearn,
  siSocketdotio,
  siSpringboot,
  siStreamlit,
  siTailwindcss,
  siTypescript,
  siVercel,
  siLeetcode,
  siCodeforces,
  siGeeksforgeeks,
  type SimpleIcon,
} from "simple-icons";
import {
  BarChart3,
  Binary,
  Brain,
  Code2,
  Cpu,
  KeyRound,
  Layers,
  Network,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Brand marks come from simple-icons; anything it doesn't carry falls back to a Lucide glyph. */
const brand: Record<string, SimpleIcon> = {
  "C++": siCplusplus,
  Java: siOpenjdk,
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  HTML5: siHtml5,
  CSS3: siCss,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  "Socket.IO": siSocketdotio,
  "JWT auth": siJsonwebtokens,
  MongoDB: siMongodb,
  Mongoose: siMongoose,
  "Atlas Vector Search": siMongodb,
  "MongoDB Atlas Vector Search": siMongodb,
  JWT: siJsonwebtokens,
  NumPy: siNumpy,
  Pandas: siPandas,
  MySQL: siMysql,
  "Google Gemini API": siGooglegemini,
  "Scikit-learn": siScikitlearn,
  "Pandas & NumPy": siPandas,
  Streamlit: siStreamlit,
  Jest: siJest,
  Vercel: siVercel,
  Render: siRender,
  "Spring Boot": siSpringboot,
  Git: siGit,
  GitHub: siGithub,
  Netlify: siNetlify,
  Figma: siFigma,
  LeetCode: siLeetcode,
  Codeforces: siCodeforces,
  GeeksforGeeks: siGeeksforgeeks,
};

const fallback: Record<string, LucideIcon> = {
  NextAuth: KeyRound,
  "RAG pipelines": Workflow,
  Matplotlib: BarChart3,
  "VS Code": Code2,
  "Data Structures & Algorithms": Binary,
  "Operating Systems": Cpu,
  "Computer Networks": Network,
  "System Design": Layers,
};

export function hasIcon(name: string): boolean {
  return name in brand || name in fallback;
}

export function TechIcon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const icon = brand[name];
  if (icon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Fallback = fallback[name] ?? Brain;
  return <Fallback size={size} aria-hidden className={className} />;
}
