type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleId?: string;
  description?: string;
  number?: string;
  align?: "left" | "right";
};

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  number,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <div className="section-heading__meta">
        <span className="eyebrow"><i aria-hidden="true" />{eyebrow}</span>
        {number ? <span className="section-heading__number">{number}</span> : null}
      </div>
      <h2 id={titleId}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
