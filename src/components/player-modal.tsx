"use client";

import { RosterContext } from "@/context/roster-context";
import { useContext } from "react";
import { ToneChip, SkillRow } from "./lineup/lineup-components";

export function PlayerModal() {
  const { selectedPlayer, sheetOpen, setSheetOpen, setRoster } =
    useContext(RosterContext);

  const handleDelete = () => {
    setRoster((current) => current.filter((p) => p.id !== selectedPlayer.id));
    setSheetOpen(false);
  };

  return (
    <>
      {sheetOpen ? (
        <div
          className="z-40 fixed inset-0 flex justify-center items-center px-4 sm:px-6 py-4 sm:py-6 bg-text-main/55"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0"
            aria-label="Close player details"
            onClick={() => setSheetOpen(false)}
          />
          <section className="z-10 relative bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-border-subtle rounded-md sm:rounded-lg w-full sm:max-w-3xl max-h-3/4 overflow-hidden">
            <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-border-subtle border-b">
              <div>
                <p className="font-mono font-semibold text-[11px] text-on-surface-variant uppercase tracking-[0.22em]">
                  Player editor
                </p>
                <h2
                  className="font-bold text-[28px] text-text-main leading-tight"
                  style={{ fontFamily: "var(--font-archivo-narrow)" }}
                >
                  {selectedPlayer.name}
                </h2>
              </div>
              <button
                type="button"
                className="flex justify-center items-center bg-surface-container-lowest hover:bg-surface-container-low border border-border-subtle rounded-full w-12 h-12 text-on-surface-variant transition-colors"
                onClick={() => setSheetOpen(false)}
                aria-label="Close"
              >
                <span
                  className="text-[22px] material-symbols-outlined"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            <div className="px-4 sm:px-6 py-4 sm:py-6 max-h-[calc(88vh-5rem)] overflow-y-auto">
              <div className="gap-4 grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                <div className="bg-surface-container-low p-4 border border-border-subtle rounded-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex justify-center items-center bg-home-navy rounded-full w-14 h-14 font-mono font-semibold text-[16px] text-on-primary">
                      {selectedPlayer.initials}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.18em]">
                          #{selectedPlayer.jersey}
                        </span>
                        <ToneChip
                          tone={selectedPlayer.tone}
                          label={selectedPlayer.active ? "Active" : "Inactive"}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {selectedPlayer.positions.map((position) => (
                      <ToneChip
                        key={position}
                        tone={selectedPlayer.tone}
                        label={position}
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 border border-border-subtle rounded-sm">
                  <div className="space-y-1">
                    <div className="font-semibold text-md text-on-surface-variant uppercase tracking-[0.18em]">
                      Skill profile
                    </div>
                  </div>
                  <div className="space-y-1 mt-3">
                    <SkillRow
                      label="Hitting"
                      value={selectedPlayer.hitting}
                      tone={selectedPlayer.tone}
                    />
                    <SkillRow
                      label="Fielding"
                      value={selectedPlayer.fielding}
                      tone={selectedPlayer.tone}
                    />
                    <SkillRow
                      label="Speed"
                      value={selectedPlayer.speed}
                      tone={selectedPlayer.tone}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 bg-surface-container-low mt-4 p-4 border border-border-subtle rounded-sm">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 px-4 border border-red-200 rounded-sm h-12 font-semibold text-red-600 transition-colors"
                  onClick={handleDelete}
                >
                  <span
                    className="text-[20px] material-symbols-outlined"
                    aria-hidden="true"
                  >
                    delete
                  </span>
                  Delete
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 bg-home-navy hover:bg-primary-container px-4 rounded-sm h-12 font-semibold text-on-primary transition-colors"
                  onClick={() => setSheetOpen(false)}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
