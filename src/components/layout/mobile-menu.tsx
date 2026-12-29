"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type MenuItem = { label: string; href: string };

export function MobileMenu({ items }: { items: readonly MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="mobile-nav">
      <button
        ref={triggerRef}
        type="button"
        className="mobile-nav__toggle"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="mobile-navigation" className={`mobile-nav__panel${open ? " is-open" : ""}`} aria-label="Navegación móvil" aria-hidden={!open}>
        <span className="mobile-nav__label">NAVEGACIÓN</span>
        {items.map((item, index) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <span>0{index + 1}</span>{item.label}
          </a>
        ))}
        <a className="mobile-nav__contact" href="#contacto" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </div>
  );
}
