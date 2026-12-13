interface Props {
  href?: string;
  target?: string;
  download?: string;
  label?: string;
  icon?: string;
  classes?: string;
  onClick?: () => void;
}

const Button = ({
  variant,
  href,
  target = "_self",
  download,
  label,
  icon,
  classes = "",
  onClick,
}: Props & { variant: "primary" | "outline" }) => {
  const className = `btn btn-${variant} ${classes}`;
  const content = (
    <>
      {label}
      {icon && (
        <span className="material-symbols-rounded" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        download={download}
        className={className}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
};

const ButtonPrimary = (props: Props) => <Button variant="primary" {...props} />;
const ButtonOutline = (props: Props) => <Button variant="outline" {...props} />;

export { ButtonPrimary, ButtonOutline };
