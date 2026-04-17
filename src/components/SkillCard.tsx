interface Props {
  imgSrc?: string;
  label: string;
  desc?: string;
  classes?: string;
}

const SkillCard = ({ imgSrc, label, classes }: Props) => {
  if (!imgSrc) {
    return (
      <div
        className={`flex items-center justify-center px-3 py-2.5 rounded-xl
        bg-zinc-800/60 border border-zinc-700/40 hover:bg-zinc-700/60
        transition-all duration-300 ${classes}`}
      >
        <span className="text-sm font-medium text-zinc-300">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={`group flex items-center gap-4 p-3 rounded-xl bg-zinc-900/50 shadow-sm
      hover:bg-zinc-800 hover:shadow-md transition-all duration-300 ${classes}`}
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-zinc-800 shrink-0">
        <img
          src={imgSrc}
          alt={label}
          className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <h3 className="text-base font-medium text-zinc-300 group-hover:text-white transition-colors">
        {label}
      </h3>
    </div>
  );
};

export default SkillCard;
