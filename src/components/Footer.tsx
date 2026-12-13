import { ButtonPrimary } from "./Button";

const sitemap = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Contact me",
    href: "#contact",
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/aymendamak",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aymen-damak-2a5a2277/",
  },
];

const Footer = () => {
  return (
    <footer className="section">
      <div className="container">
        <div className="lg:grid lg:grid-cols-2">
          <div className="mb-10">
            <h2 className="headline-1 mb-8 lg:max-w-[12ch] reveal-up">
              Let&apos;s talk.
            </h2>

            <ButtonPrimary
              href="mailto:aymendamak2@gmail.com"
              label="Say hello"
              icon="chevron_right"
              classes="reveal-up"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:pl-20">
            <div>
              <p className="mb-2 reveal-up">Sitemap</p>
              <ul>
                {sitemap.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="block text-sm text-zinc-400 py-1 
                      transition-colors hover:text-zinc-200 reveal-up"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 reveal-up">Socials</p>
              <ul>
                {socials.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="block text-sm text-zinc-400 py-1 
                      transition-colors hover:text-zinc-200 reveal-up"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="text-zinc-500 text-sm pt-10 mb-8 reveal-up">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-zinc-200">Aymen Damak</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
