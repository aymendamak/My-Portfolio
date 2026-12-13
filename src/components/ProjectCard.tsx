import { useState } from "react";

export interface ProjectLink {
  label: string;
  href: string;
  icon: string;
}

interface Props {
  images: string[];
  tags: string[];
  title: string;
  description?: string;
  links?: ProjectLink[];
  badge?: string;
  badgeTone?: "live" | "wip";
  classes?: string;
}

const ProjectCard = ({
  images,
  tags,
  title,
  description,
  links,
  badge,
  badgeTone = "wip",
  classes = "",
}: Props) => {
  const [current, setCurrent] = useState(0);

  return (
    <div
      className={`relative flex flex-col p-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700/50
      active:bg-zinc-700/60 ring-1 ring-inset ring-zinc-50/5 transition-colors ${classes}`}
    >
      <figure className="img-box aspect-video rounded-lg mb-3">
        {images.length > 0 ? (
          <img
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full grid place-items-center bg-gradient-to-br from-zinc-700 to-zinc-800">
            <span className="text-zinc-400 text-sm tracking-wide">
              Screenshots coming soon
            </span>
          </div>
        )}
      </figure>

      {images.length > 1 && (
        <div className="flex gap-2 mb-4" role="tablist" aria-label={`${title} screenshots`}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`Show screenshot ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={`w-16 aspect-video rounded-md overflow-hidden ring-2 transition
              ${index === current ? "ring-sky-400" : "ring-transparent opacity-60 hover:opacity-100"}`}
            >
              <img src={src} alt="" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <h3 className="title-1 mb-2">{title}</h3>

      {description && (
        <p className="text-sm text-zinc-400 mb-3">{description}</p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {tags.map((label) => (
          <span
            className="h-8 text-sm text-zinc-400 bg-zinc-50/5 grid items-center px-3 rounded-lg"
            key={label}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-4 mt-auto">
        {badge && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${
              badgeTone === "live"
                ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                : "bg-amber-400/10 text-amber-400 border-amber-400/20"
            }`}
          >
            {badge}
          </span>
        )}
        {links?.map(({ label, href, icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="w-11 h-11 rounded-lg grid place-items-center
              bg-sky-400 text-zinc-950 shrink-0 hover:bg-sky-500 transition-colors"
          >
            <span className="material-symbols-rounded" aria-hidden="true">
              {icon}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
