"use client";

import { useState } from "react";
import Link from "next/link";

const navItems = [
  { label: "Biography", href: "/biography" },
  { label: "Concerts", href: "/#stages" },
  { label: "Academy", href: "/learn" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/**
 * Site header. `overlay` places it on top of the homepage hero photo;
 * otherwise it sits in the normal flow above the page content.
 */
export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-20"
          : "relative z-20 border-b border-line"
      }
    >
      <div className="flex items-center justify-between gap-5 px-[5vw] py-6 md:py-8">
        <Link
          href="/"
          aria-label="Juri Nardelli, home"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-brass font-display text-[18px] text-ivory hover:text-ivory"
        >
          J<span className="text-brass-light">N</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9 text-[12px] uppercase tracking-[0.22em]">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-ivory hover:text-brass-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="label text-ivory md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-line bg-ink px-[5vw] pb-10 md:hidden"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-[28px] text-ivory hover:text-brass-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
