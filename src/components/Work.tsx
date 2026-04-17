import ProjectCard from "./ProjectCard";

type Work = {
  imgSrc: string;
  title: string;
  description: string;
  tags: string[];
  badge: string;
  projectLink?: string[];
};

const works: Work[] = [
  {
    imgSrc: "/images/project-1.jpg",
    title: "SWAY — Investment Tracker",
    description:
      "SaaS application for tracking personal investments. Interactive dashboard, portfolio management, real-time data. Deployed on AWS CloudFront + Render + Supabase.",
    tags: [
      "Angular",
      "Node.js",
      "TypeScript",
      "Supabase",
      "AWS CloudFront",
      "GitHub Actions",
    ],
    badge: "🚧 In staging",
  },
  {
    imgSrc: "/images/project-2.jpg",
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

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {works.map(
            ({ imgSrc, title, description, tags, projectLink, badge }, key) => (
              <ProjectCard
                key={key}
                imgSrc={imgSrc}
                title={title}
                description={description}
                tags={tags}
                projectLink={projectLink}
                badge={badge}
                classes="reveal-up"
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Work;
