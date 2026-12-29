import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  icon?: ReactNode;
};

export function ActionLink({ children, variant = "primary", icon, className = "", ...props }: ActionLinkProps) {
  return (
    <a className={`action-link action-link--${variant} ${className}`.trim()} {...props}>
      <span>{children}</span>
      {icon ? <span className="action-link__icon" aria-hidden="true">{icon}</span> : null}
    </a>
  );
}
