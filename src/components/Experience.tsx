type Entry = {
  role: string;
  company: string;
  period: string;
  stack: string[];
  highlights: string[];
};

const experiences: Entry[] = [
  {
    role: "Fullstack Engineer — Angular · Node.js",
    company: "Pop Valet",
    period: "Jul 2025 — Present",
    stack: [
      "Node.js",
      "Express.js",
      "Angular",
      "Capacitor",
      "TypeScript",
      "AWS",
    ],
    highlights: [
      "Build features end to end: Node.js / Express backend and an Angular + Capacitor app for web and mobile.",
      "Migrated the frontend from Angular 10 to Angular 20, across ten major versions.",
      "Migrated the backend from Node.js 12 to Node.js 22.",
      "Deployed a new testing environment on AWS.",
      "Strengthened the security of the AWS architecture with IAM permissions and Security Groups.",
    ],
  },
  {
    role: "Fullstack Engineer — Angular · PHP",
    company: "CGI",
    period: "Jun 2023 — Jun 2025",
    stack: ["Angular", "TypeScript", "PHP", "Oracle", "Tailwind CSS", "Jest"],
    highlights: [
      "Develop and optimise a large Angular application: faster load times and advanced interactive features.",
      "Harden the PHP backend against XSS, CSRF and SQL injection; input validation and data filtering.",
      "Mentor a junior developer (PHP, Git, GitFlow) and run regular pair programming and code reviews.",
      "Introduce unit testing with Jest; first steps with Spring Boot microservices.",
    ],
  },
  {
    role: "Fullstack Engineer — Angular · Node.js",
    company: "Exolis",
    period: "Feb 2021 — Jun 2023",
    stack: ["Node.js", "Express.js", "Angular", "MySQL", "Cordova", "Jest"],
    highlights: [
      "Designed and built REST APIs with Node.js and Express: JWT auth, validation middleware, caching and error handling.",
      "Built responsive Angular interfaces with reusable components.",
      "Designed and optimised MySQL schemas and queries.",
      "Contributed to building and shipping iOS and Android apps with Cordova.",
    ],
  },
];

const education = {
  school: "Polytech Marseille",
  degree: "Engineering degree in Computer Science",
  period: "2018 — 2021",
};

const Experience = () => {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up">Experience</h2>

        <ol className="relative border-l border-zinc-700/60 ml-2">
          {experiences.map(({ role, company, period, stack, highlights }) => (
            <li key={company} className="relative mb-10 ml-6 reveal-up">
              <span className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-sky-400 ring-4 ring-zinc-900" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="title-1">
                  {role} <span className="text-sky-400">@ {company}</span>
                </h3>
                <p className="text-sm text-zinc-400">{period}</p>
              </div>

              <ul className="mt-3 space-y-1.5 text-zinc-400 list-disc pl-5 max-w-[75ch]">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="h-7 text-xs text-zinc-400 bg-zinc-50/5 grid items-center px-3 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          ))}

          <li className="relative ml-6 reveal-up">
            <span className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-zinc-500 ring-4 ring-zinc-900" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="title-1">
                {education.degree}{" "}
                <span className="text-zinc-400">@ {education.school}</span>
              </h3>
              <p className="text-sm text-zinc-400">{education.period}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default Experience;
