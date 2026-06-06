"use client";

import { navItems } from "@/data/lineup";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="top-0 z-30 sticky bg-primary/90 backdrop-blur-md border-border-subtle border-b">
      <div
        className="flex justify-between items-center gap-4 px-4 md:px-8 py-4 font-bold text-on-primary"
        style={{ fontFamily: "var(--font-archivo-narrow)" }}
      >
        <Link className="flex items-center gap-3 w-full md:w-xs" href="/">
          <div className="flex justify-center items-center text-on-primary">
            <span
              className="text-[24px] material-symbols-outlined"
              aria-hidden="true"
            >
              sports_baseball
            </span>
          </div>
          <div className="justify-center mx-auto md:mx-0">
            <h1 className="text-3xl md:text-4xl leading-none">Dugout Pro</h1>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-16 px-8 w-full text-xl a:">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className={`flex items-center gap-2 hover:text-on-primary transition-colors ${item.href === pathname ? "text-on-primary" : "text-on-primary/75"}`}
            >
              <span
                className="text-lg material-symbols-outlined"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/settings"
          aria-label="Settings"
          className="flex justify-center items-center w-10 h-10"
        >
          <span
            className="text-[24px] text-on-primary material-symbols-outlined"
            data-icon="settings"
          >
            settings
          </span>
        </Link>
      </div>
    </header>
  );
}
