"use client";

import { useContext, useState } from "react";
import { RosterContext } from "@/context/roster-context";
import { Player } from "@/data/lineup";
import { ToneChip } from "./lineup/lineup-components";
import { AddPlayerModal } from "./add-player-modal";

function PlayerCard({
  player,
  onToggle,
  onInspect,
}: {
  player: Player;
  onToggle: () => void;
  onInspect: () => void;
}) {
  return (
    <article className="bg-surface-container-lowest hover:bg-surface-container-low p-4 border border-border-subtle rounded-sm transition-colors">
      <div className="flex flex-row justify-between items-start gap-4">
        <button
          type="button"
          onClick={onInspect}
          className="flex flex-1 items-start gap-4 min-w-0 text-left"
        >
          <div className="flex flex-none justify-center items-center bg-surface-container-high rounded-full w-12 h-12 font-mono font-semibold text-[14px] text-on-surface-variant">
            {player.initials}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className="font-bold text-[20px] text-text-main truncate leading-6"
                style={{ fontFamily: "var(--font-archivo-narrow)" }}
              >
                {player.name}
              </h3>
              <span className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.18em]">
                #{player.jersey}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {player.positions.map((position) => (
                <ToneChip key={position} tone={player.tone} label={position} />
              ))}
            </div>
          </div>
        </button>

        <div className="flex flex-col items-center md:items-end gap-3">
          <span className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.18em]">
            {player.active ? "Present" : "Absent"}
          </span>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={player.active}
            aria-label={`${player.active ? "Deactivate" : "Activate"} ${player.name}`}
            className={` relative inline-flex h-8 w-14 flex-none items-center rounded-full border-2 transition-colors ${
              player.active
                ? "border-turf-green bg-turf-green"
                : "border-outline-variant bg-surface-container-highest"
            }`}
          >
            <span
              className={`inline-block h-6 w-6 rounded-full bg-white transition-transform shadow-sm ${
                player.active ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export function Roster() {
  const { roster, togglePlayer, openSheetFor } = useContext(RosterContext);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <section className="space-y-4">
      <div className="flex md:flex-row flex-col justify-between items-center gap-4">
        <div>
          <h2
            className="font-bold text-[24px] text-text-main leading-tight"
            style={{ fontFamily: "var(--font-archivo-narrow)" }}
          >
            Active Roster
          </h2>
          <p className="hidden lg:block mt-1 text-[15px] text-on-surface-variant leading-6">
            Click a player to edit skills, or toggle them on and off for the
            game.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex justify-center items-center gap-2 bg-home-navy hover:bg-primary-container px-4 rounded-sm w-full md:w-auto h-12 font-semibold text-on-primary transition-colors"
        >
          <span
            className="text-[20px] material-symbols-outlined"
            aria-hidden="true"
          >
            add
          </span>
          Add Player
        </button>
      </div>

      <div className="gap-4 grid">
        {roster.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            onToggle={() => togglePlayer(player.id)}
            onInspect={() => openSheetFor(player.id)}
          />
        ))}
      </div>

      <AddPlayerModal isOpen={addOpen} onClose={() => setAddOpen(false)} />
    </section>
  );
}
