import type { BattingSlot, NavItem, Player, PlayerTone } from "@/data/lineup";

function getToneClasses(tone: PlayerTone) {
  if (tone === "starter") {
    return "border-transparent bg-turf-green text-on-primary";
  }

  if (tone === "warning") {
    return "border-action-red bg-error-container text-action-red";
  }

  return "border-transparent bg-surface-dim text-on-surface";
}

export function RatingStars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1 text-clay-orange">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < value;

        return (
          <span
            key={index}
            className="text-md leading-none material-symbols-outlined"
            style={{ fontVariationSettings: filled ? '"FILL" 1' : '"FILL" 0' }}
            aria-hidden="true"
          >
            star
          </span>
        );
      })}
    </div>
  );
}

export function ToneChip({ tone, label }: { tone: PlayerTone; label: string }) {
  return (
    <span
      className={`inline-flex h-8 items-center rounded-full border px-3 font-mono text-[12px] font-medium uppercase tracking-[0.14em] ${getToneClasses(
        tone,
      )}`}
    >
      {label}
    </span>
  );
}

export function InfoCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="bg-surface-container-low p-4 border border-border-subtle rounded-[4px]">
      <div className="font-semibold text-[12px] text-on-surface-variant uppercase tracking-[0.18em]">
        {label}
      </div>
      <div
        className="mt-2 font-bold text-[28px] text-text-main leading-none"
        style={{ fontFamily: "var(--font-archivo-narrow)" }}
      >
        {value}
      </div>
      <p className="mt-2 text-[15px] text-on-surface-variant leading-6">
        {detail}
      </p>
    </div>
  );
}

export function AssignmentCell({
  value,
  bench = false,
}: {
  value: string;
  bench?: boolean;
}) {
  return (
    <div
      className={`inline-flex h-10 w-full min-w-[5rem] items-center justify-center rounded-[4px] px-3 text-[14px] font-semibold transition-colors ${
        value === "Open"
          ? "border border-dashed border-outline-variant bg-surface-container-low text-outline"
          : "border border-transparent bg-home-navy text-on-primary shadow-[0_1px_2px_rgba(0,0,0,0.1)] hover:bg-[#0a2342]/90"
      }`}
      title={value !== "Open" ? value : undefined}
    >
      <span className="truncate">{value}</span>
    </div>
  );
}

export function SkillRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: PlayerTone;
}) {
  return (
    <div className="flex justify-between items-center gap-4 py-3 border-border-subtle border-b last:border-b-0">
      <span className="text-md text-text-main">{label}</span>
      <RatingStars value={value} />
    </div>
  );
}
