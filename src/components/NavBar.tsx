import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface Props {
  navOpen: boolean;
  onNavigate?: () => void;
}

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact", mobileOnly: true },
];

const NavBar = ({ navOpen, onNavigate }: Props) => {
  const [activeId, setActiveId] = useState("home");
  const activeBox = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const moveActiveBox = useCallback(() => {
    const link = linkRefs.current[activeId];
    const box = activeBox.current;
    if (!link || !box) return;

    // Hidden link (e.g. "Contact" on desktop): hide the box instead of
    // stretching it to a 0x0 rect.
    if (link.offsetWidth === 0) {
      box.style.opacity = "0";
      return;
    }
    box.style.opacity = "1";
    box.style.top = `${link.offsetTop}px`;
    box.style.left = `${link.offsetLeft}px`;
    box.style.width = `${link.offsetWidth}px`;
    box.style.height = `${link.offsetHeight}px`;
  }, [activeId]);

  useLayoutEffect(moveActiveBox, [moveActiveBox, navOpen]);

  useEffect(() => {
    window.addEventListener("resize", moveActiveBox);
    return () => window.removeEventListener("resize", moveActiveBox);
  }, [moveActiveBox]);

  // Scroll spy: highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={"navbar " + (navOpen ? "active" : "")}>
      {navItems.map(({ label, id, mobileOnly }) => (
        <a
          href={`#${id}`}
          key={id}
          ref={(el) => {
            linkRefs.current[id] = el;
          }}
          className={
            "nav-link" +
            (activeId === id ? " active" : "") +
            (mobileOnly ? " md:hidden" : "")
          }
          aria-current={activeId === id ? "page" : undefined}
          onClick={() => {
            setActiveId(id);
            onNavigate?.();
          }}
        >
          {label}
        </a>
      ))}
      <div className="active-box" ref={activeBox}></div>
    </nav>
  );
};

export default NavBar;
