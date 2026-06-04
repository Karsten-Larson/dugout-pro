"use client";

import { RosterContext } from "@/context/roster-context";
import { BattingSlot, Player } from "@/data/lineup";
import { useContext } from "react";

export function LineupRow({
  slot,
  player,
  onInspect,
}: {
  slot: BattingSlot;
  player: Player;
  onInspect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onInspect}
      className="items-center gap-3 grid grid-cols-[auto_minmax(0,1fr)_auto] bg-surface-container-lowest hover:bg-surface-container-low p-3 border border-border-subtle rounded-[4px] w-full text-left transition-colors"
    >
      <span
        className="text-outline text-[20px] material-symbols-outlined"
        aria-hidden="true"
      >
        drag_indicator
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="flex justify-center items-center bg-home-navy rounded-full w-8 h-8 font-mono font-semibold text-[12px] text-on-primary"
            aria-hidden="true"
          >
            {slot.slot}
          </span>
          <span className="font-semibold text-[18px] text-text-main truncate leading-6">
            {player.name}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 text-right">
        <span className="font-semibold text-[12px] text-on-surface-variant uppercase tracking-[0.16em]">
          Edit
        </span>
      </div>
    </button>
  );
}

export function BattingOrder() {
  const { roster, rosterById, openSheetFor, battingOrder } =
    useContext(RosterContext);

  return (
    <section className="space-y-4 bg-surface-container-lowest p-5 border border-border-subtle rounded-sm">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2
            className="font-bold text-[24px] text-text-main leading-tight"
            style={{ fontFamily: "var(--font-archivo-narrow)" }}
          >
            Batting Order
          </h2>
          <p className="mt-1 text-[15px] text-on-surface-variant leading-6">
            Drag handles are ready for future reordering, and each slot can open
            the player editor.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {battingOrder.map((slot) => {
          const player = rosterById[slot.playerId] ?? roster[0];

          return (
            <LineupRow
              key={slot.slot}
              slot={slot}
              player={player}
              onInspect={() => openSheetFor(slot.playerId)}
            />
          );
        })}
      </div>
    </section>
  );
}
