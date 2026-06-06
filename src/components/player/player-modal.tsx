"use client";

import { RosterContext } from "@/context/roster-context";
import { useContext, useState } from "react";
import { ToneChip, SkillRow } from "../lineup/lineup-components";
import {
  PlayerForm,
  buildInitials,
  getPlayerTone,
  NewPlayerForm,
} from "./add-player-modal";

export function PlayerModal() {
  const { roster, selectedPlayer, sheetOpen, setSheetOpen, setRoster } =
    useContext(RosterContext);

  if (roster.length === 0 || !selectedPlayer) return null;

  const [isEditing, setIsEditing] = useState(false);

  const handleClose = () => {
    setIsEditing(false);
    setSheetOpen(false);
  };

  const handleDelete = () => {
    if (
      window.confirm(`Are you sure you want to delete ${selectedPlayer.name}?`)
    ) {
      setRoster((current) => current.filter((p) => p.id !== selectedPlayer.id));
      handleClose();
    }
  };

  const handleEditSubmit = (data: NewPlayerForm) => {
    const updatedPlayer = {
      ...selectedPlayer,
      name: data.name,
      initials: buildInitials(data.name),
      jersey: data.jersey,
      positions: data.positions,
      tone: getPlayerTone(data.hitting, data.fielding, data.speed),
      hitting: data.hitting,
      fielding: data.fielding,
      speed: data.speed,
    };

    setRoster((current) =>
      current.map((p) => (p.id === selectedPlayer.id ? updatedPlayer : p)),
    );
    setIsEditing(false);
  };

  if (!sheetOpen) return null;

  return (
    <div
      className="z-40 fixed inset-0 flex justify-center items-center px-4 sm:px-6 py-4 sm:py-6 bg-text-main/55"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close player details"
        onClick={handleClose}
      />
      <section className="z-10 relative flex flex-col bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-border-subtle rounded-md sm:rounded-lg w-full sm:max-w-3xl max-h-[90vh] overflow-hidden">
        <div className="flex flex-none justify-between items-center px-4 sm:px-6 py-4 border-border-subtle border-b">
          <div>
            <p className="font-mono font-semibold text-[11px] text-on-surface-variant uppercase tracking-[0.22em]">
              {isEditing ? "Edit Player" : "Player details"}
            </p>
            <h2
              className="font-bold text-[28px] text-text-main leading-tight"
              style={{ fontFamily: "var(--font-archivo-narrow)" }}
            >
              {isEditing ? "Edit Details" : selectedPlayer.name}
            </h2>
          </div>
          <button
            type="button"
            className="flex justify-center items-center bg-surface-container-lowest hover:bg-surface-container-low border border-border-subtle rounded-full w-12 h-12 text-on-surface-variant transition-colors"
            onClick={handleClose}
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

        <div className="flex-1 overflow-y-auto">
          {!isEditing ? (
            <div className="px-4 sm:px-6 py-4 sm:py-6">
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
                  onClick={() => setIsEditing(true)}
                >
                  Edit Player
                </button>
              </div>
            </div>
          ) : (
            <PlayerForm
              initialData={{
                name: selectedPlayer.name,
                jersey: selectedPlayer.jersey,
                positions: selectedPlayer.positions,
                hitting: selectedPlayer.hitting,
                fielding: selectedPlayer.fielding,
                speed: selectedPlayer.speed,
                active: selectedPlayer.active,
              }}
              playerIdToExclude={selectedPlayer.id}
              onSubmit={handleEditSubmit}
              onCancel={() => setIsEditing(false)}
              submitLabel="Save Changes"
            />
          )}
        </div>
      </section>
    </div>
  );
}
