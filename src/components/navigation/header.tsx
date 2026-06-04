import { navItems } from "@/data/lineup";

export function Header() {
  return (
    <header className="top-0 z-30 sticky bg-primary/90 backdrop-blur-md border-border-subtle border-b">
      <div
        className="flex justify-between items-center gap-4 px-4 md:px-8 py-4 font-bold text-on-primary"
        style={{ fontFamily: "var(--font-archivo-narrow)" }}
      >
        <a className="flex items-center gap-3 w-full md:w-xs" href="/">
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
        </a>

        <div className="hidden md:flex items-center gap-16 px-8 w-full text-xl a:cursor-pointer">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} aria-label={item.label}>
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/settings"
          aria-label="Settings"
          className="flex justify-center items-center w-10 h-10 cursor-pointer"
        >
          <span
            className="text-[24px] text-on-primary material-symbols-outlined"
            data-icon="settings"
          >
            settings
          </span>
        </a>
      </div>
    </header>
  );
}
