import ProjectCard, { type ProjectLink } from "./ProjectCard";

type Work = {
  images: string[];
  title: string;
  description: string;
  tags: string[];
  badge?: string;
  badgeTone?: "live" | "wip";
  links?: ProjectLink[];
};

const works: Work[] = [
  {
    images: ["/images/sway-overview.png", "/images/sway-etfs.png"],
    title: "SWAY — Investment Tracker",
    description:
      "SaaS application for tracking personal investments across crypto, stocks and ETFs. Net-worth dashboard, allocation breakdown, per-asset performance and real-time market data. Deployed on AWS CloudFront + Render + Supabase.",
    tags: [
      "Angular",
      "Node.js",
      "TypeScript",
      "Supabase",
      "AWS CloudFront",
      "GitHub Actions",
    ],
    badge: "🟢 Live in production",
    badgeTone: "live",
  },
  {
    images: [],
    title: "Flowra — Project Management Tool",
    description:
      "Jira-like project management tool built from scratch. Ticket management, Kanban boards, team collaboration.",
    tags: [
      "Angular",
      "Node.js",
      "TypeScript",
      "Supabase",
      "Render",
      "GitHub Actions",
    ],
    badge: "🚧 In development",
  },
];

const Work = () => {
  return (
    <section className="section" id="work">
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up">Featured Projects</h2>

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))] md:grid-cols-2">
          {works.map((work) => (
            <ProjectCard key={work.title} {...work} classes="reveal-up" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
