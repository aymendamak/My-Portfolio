const aboutItems = [
  {
    label: "SaaS Products in development",
    number: 2,
  },
  {
    label: "Years of experience",
    number: 5,
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
          <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[80ch]">
            Fullstack engineer with 5 years of experience, specialized in
            Angular and Node.js.
            <br />
            I work autonomously on end-to-end web projects — from architecture
            to production deployment on AWS.
            <br />
            Currently employed full-time, I&apos;m building two SaaS products
            (SWAY and Flowra) to deepen my product engineering expertise.
            <br />
            Available for freelance from mid-2028.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {aboutItems.map(({ label, number }, key) => (
              <div key={key}>
                <div className="flex items-center md:mb-2">
                  <span className="text-2xl font-semibold md:text-4xl">
                    {number}
                  </span>
                  <span className="text-sky-400 font-semibold">+</span>
                </div>

                <p className="text-sm text-zinc-400"> {label} </p>
              </div>
            ))}

            <img
              src="/images/FWD-logo-removedbg.png"
              alt="Logo"
              width={60}
              height={60}
              className="ml-auto md:w-[60px] md:h-[60px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
