"use client";

import { navItems, type NavItem } from "@/data/lineup";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function FooterNavButton({ label, icon, href }: NavItem) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`flex h-full w-full flex-col items-center justify-center gap-1 border-t-4 px-2 transition-colors ${
        isActive
          ? "border-action-red bg-primary-container text-on-primary"
          : "border-transparent bg-home-navy text-on-primary/75 hover:bg-primary-container"
      }`}
    >
      <span
        className="text-[22px] material-symbols-outlined"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="font-semibold text-[12px] uppercase tracking-[0.16em]">
        {label}
      </span>
    </Link>
  );
}

export function Footer() {
  return (
    <nav className="md:hidden bottom-0 z-30 fixed inset-x-0 bg-home-navy shadow-[0_-8px_24px_rgba(4,22,47,0.18)] border-border-subtle border-t h-20">
      <div className="grid grid-cols-4 h-full">
        {navItems.map((item) => (
          <FooterNavButton key={item.label} {...item} />
        ))}
      </div>
    </nav>
  );
}
