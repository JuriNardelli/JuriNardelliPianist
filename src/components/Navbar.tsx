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
          className="font-display text-[22px] text-ivory hover:text-brass-light"
        >
          Juri Nardelli
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9 label">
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
                  className="block py-5 font-display font-normal text-[30px] text-ivory hover:text-brass-light"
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
