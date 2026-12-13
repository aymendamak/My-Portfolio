const aboutItems = [
  {
    label: "Years of experience",
    number: 5,
  },
  {
    label: "Side SaaS products",
    number: 2,
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
          <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[80ch]">
            Computer science engineer from Polytech Marseille. I started in
            2021 building REST APIs and Angular front-ends at Exolis, then
            worked at CGI on Angular applications, web security (OWASP) and
            mentoring junior developers. Today I&apos;m at Pop Valet in Paris,
            working across Node.js, Angular / Capacitor and AWS.
            <br />
            <br />
            I like owning a project end to end: designing the architecture,
            writing the code, setting up CI/CD and getting it running in
            production. On the side I build my own SaaS products: SWAY is live
            in production, and Flowra is in development.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {aboutItems.map(({ label, number }) => (
              <div key={label}>
                <div className="flex items-center md:mb-2">
                  <span className="text-2xl font-semibold md:text-4xl">
                    {number}
                  </span>
                  <span className="text-sky-400 font-semibold">+</span>
                </div>

                <p className="text-sm text-zinc-400">{label}</p>
              </div>
            ))}

            <img
              src="/images/FWD-logo-removedbg.png"
              alt=""
              aria-hidden="true"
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
