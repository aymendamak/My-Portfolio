import { ButtonOutline, ButtonPrimary } from "./Button";

const Hero = () => {
  const handleDownloadCV = () => {
    const cvPath = "/CV/DAMAK_AYMEN_EN.pdf";

    const link = document.createElement("a");
    link.href = cvPath;
    link.download = "Aymen_Damak_CV.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container lg:grid lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping"></span>
              </span>
              Open to opportunities from 2028
            </div>
          </div>
          <h2 className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-4 lg:mb-6">
            Fullstack Engineer — Angular · Node.js · AWS
          </h2>
          <p className="text-zinc-400 mb-8 lg:mb-10 max-w-[40ch] md:text-lg">
            Fullstack engineer with 5 years of experience, specialized in
            Angular and Node.js. From architecture to production on AWS.
          </p>
          <div className="flex items-center gap-3">
            <ButtonPrimary
              label="Download CV"
              icon="download"
              onClick={handleDownloadCV}
            />
            <ButtonOutline
              href="#about"
              label="Scroll down"
              icon="arrow_downward"
            ></ButtonOutline>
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
              alt=""
              className="w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
