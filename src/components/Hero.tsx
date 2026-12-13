import { ButtonOutline, ButtonPrimary } from "./Button";

const Hero = () => {
  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container lg:grid lg:grid-cols-2 lg:gap-10">
        <div>
          {/* <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-amber-400">
                <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping"></span>
              </span>
              Freelance from mid-2028 · open to a chat now
            </div>
          </div> */}
          <h1 className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-4 lg:mb-6">
            Fullstack Engineer — Angular · Node.js · AWS
          </h1>
          <p className="text-zinc-400 mb-8 lg:mb-10 max-w-[40ch] md:text-lg">
            I&apos;m Aymen, a fullstack engineer (Angular &amp; Node.js) based
            in Paris. Building web applications end to end since 2021, from
            architecture to production, now deploying on AWS.
          </p>
          <div className="flex items-center gap-3">
            <ButtonPrimary
              href="/CV/DAMAK_AYMEN_EN.pdf"
              download="Aymen_Damak_CV.pdf"
              label="Download CV"
              icon="download"
            />
            <ButtonOutline
              href="#about"
              label="Scroll down"
              icon="arrow_downward"
            />
          </div>
        </div>
        <div className="hidden lg:block">
          <figure
            className="w-full max-w-[480px] ml-auto bg-gradient-to-t
          from-sky-400 via-25% via-sky-400/40 to-65% rounded-[60px] overflow-hidden"
          >
            <img
              src="/images/hero-banner.png"
              width={656}
              height={800}
              alt="Portrait of Aymen Damak"
              className="w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
