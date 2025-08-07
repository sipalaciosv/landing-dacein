"use client";

import Link from "next/link";
import Container from "@/components/shared/Container";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="h-8 w-8 rounded bg-[var(--brand)]" />
          <span className="text-base sm:text-lg font-semibold tracking-tight text-[var(--text)]">
            DACEIN LTDA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/#servicios" className="text-[var(--muted)] hover:text-[var(--text)] no-underline">Servicios</Link>
          <Link href="/#nosotros" className="text-[var(--muted)] hover:text-[var(--text)] no-underline">Nosotros</Link>
          <Link href="/contacto" className="text-[var(--muted)] hover:text-[var(--text)] no-underline">Contacto</Link>
          <ThemeToggle />
        </nav>

        {/* Mobile toggler */}
        <button
          className="md:hidden inline-flex items-center rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-[var(--border)] bg-[var(--bg)]">
          <Container className="py-3 flex flex-col gap-2">
            <Link onClick={() => setOpen(false)} href="/#servicios" className="no-underline text-[var(--text)]">Servicios</Link>
            <Link onClick={() => setOpen(false)} href="/#nosotros" className="no-underline text-[var(--text)]">Nosotros</Link>
            <Link onClick={() => setOpen(false)} href="/contacto" className="no-underline text-[var(--text)]">Contacto</Link>
            <div className="pt-2">
              <ThemeToggle />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
