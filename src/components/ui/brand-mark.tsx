type BrandMarkProps = {
  compact?: boolean;
  footer?: boolean;
};

export function BrandMark({ compact = false, footer = false }: BrandMarkProps) {
  return (
    <span
      className={`brand-lockup${compact ? " brand-lockup--compact" : ""}${footer ? " brand-lockup--footer" : ""}`}
    >
      <img
        src="/brand/logo-dm.svg"
        alt="<D || M/> Desarrollo Web"
        width={867}
        height={294}
        className="brand-logo-img"
      />
    </span>
  );
}
