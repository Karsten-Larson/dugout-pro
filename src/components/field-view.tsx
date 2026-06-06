"use client";

import { useContext, useState } from "react";
import { RosterContext } from "@/context/roster-context";
import { AssignmentCell } from "./lineup/lineup-components";
import { Player } from "@/data/lineup";

const FIELD_POSITIONS: Record<string, { top: string; left: string }> = {
  C: { top: "85%", left: "50%" },
  P: { top: "60%", left: "50%" },
  "1B": { top: "55%", left: "80%" },
  "2B": { top: "40%", left: "62%" },
  SS: { top: "40%", left: "38%" },
  "3B": { top: "55%", left: "20%" },
  LF: { top: "25%", left: "20%" },
  CF: { top: "15%", left: "50%" },
  RF: { top: "25%", left: "80%" },
};

const getPlayerDisplayName = (players: Player[], value: string) => {
  if (value === "Open") return "Open";
  const player = players.find((p) => p.initials === value || p.id === value);
  if (player) {
    const parts = player.name.trim().split(" ");
    const firstName = parts[0];

    const sameNamePlayers = players.filter(
      (p) => p.name.trim().split(" ")[0] === firstName,
    );

    if (sameNamePlayers.length === 1) {
      return firstName;
    }

    const lastName = parts.length > 1 ? parts.slice(1).join(" ") : "";
    if (!lastName) return firstName;

    let charsToKeep = 1;
    let isUnique = false;

    while (!isUnique && charsToKeep <= lastName.length) {
      const currentSuffix = lastName.substring(0, charsToKeep).toLowerCase();
      const conflict = sameNamePlayers.some((p) => {
        if (p.id === player.id) return false;
        const pParts = p.name.trim().split(" ");
        const pLastName = pParts.length > 1 ? pParts.slice(1).join(" ") : "";
        return pLastName.toLowerCase().startsWith(currentSuffix);
      });

      if (!conflict) {
        isUnique = true;
      } else {
        charsToKeep++;
      }
    }

    return `${firstName} ${lastName.substring(0, charsToKeep)}.`;
  }
  return value;
};

export function FieldView() {
  const { defensiveRows, roster, updateDefensiveRows } =
    useContext(RosterContext);
  const [currentInning, setCurrentInning] = useState(0);

  const totalInnings = defensiveRows[0]?.innings.length || 9;

  const handleDragStart = (e: React.DragEvent, position: string) => {
    e.dataTransfer.setData("position", position);
  };

  const handleDrop = (e: React.DragEvent, targetPosition: string) => {
    e.preventDefault();
    const sourcePosition = e.dataTransfer.getData("position");

    if (sourcePosition === targetPosition) return;

    const newRows = [...defensiveRows];
    const sourceRowIndex = newRows.findIndex(
      (r) => r.position === sourcePosition,
    );
    const targetRowIndex = newRows.findIndex(
      (r) => r.position === targetPosition,
    );

    if (sourceRowIndex === -1 || targetRowIndex === -1) return;

    const sourceRow = {
      ...newRows[sourceRowIndex],
      innings: [...newRows[sourceRowIndex].innings],
    };
    const targetRow = {
      ...newRows[targetRowIndex],
      innings: [...newRows[targetRowIndex].innings],
    };

    const sourceValue = sourceRow.innings[currentInning];
    const targetValue = targetRow.innings[currentInning];

    sourceRow.innings[currentInning] = targetValue;
    targetRow.innings[currentInning] = sourceValue;

    newRows[sourceRowIndex] = sourceRow;
    newRows[targetRowIndex] = targetRow;

    updateDefensiveRows(newRows);
  };

  const nextInning = () => {
    setCurrentInning((prev) => (prev + 1) % totalInnings);
  };

  const prevInning = () => {
    setCurrentInning((prev) => (prev - 1 + totalInnings) % totalInnings);
  };

  const fieldPositions = defensiveRows.filter((r) => !r.bench);
  const benchPositions = defensiveRows.filter((r) => r.bench);

  return (
    <section className="space-y-4 bg-surface-container-lowest shadow-[0_16px_32px_rgba(4,22,47,0.06)] p-5 border border-border-subtle rounded-[4px]">
      <div className="flex justify-between items-center">
        <h2
          className="font-bold text-[24px] text-text-main leading-tight"
          style={{ fontFamily: "var(--font-archivo-narrow)" }}
        >
          Field View
        </h2>
        <div className="flex items-center gap-4">
          <button
            onClick={prevInning}
            className="hover:bg-surface-dim p-1 rounded text-on-surface"
            aria-label="Previous Inning"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="min-w-[80px] font-semibold text-[15px] text-center">
            Inning {currentInning + 1}
          </div>
          <button
            onClick={nextInning}
            className="hover:bg-surface-dim p-1 rounded text-on-surface"
            aria-label="Next Inning"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>

      <div className="pb-4 sm:pb-0 w-full overflow-x-auto">
        <div className="relative bg-[#4a7c59] shadow-inner mx-auto mb-6 border-[#3a6346] border-4 rounded-lg w-full min-w-[350px] max-w-[600px] aspect-square overflow-hidden">
          {/* Dirt / Infield Diamond SVG */}
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <svg viewBox="0 0 100 100" className="opacity-60 w-full h-full">
              {/* Dirt infield */}
              <path d="M 50,80 L 20,50 L 50,20 L 80,50 Z" fill="#b99470" />
              <path
                d="M 50,80 L 22,50 L 50,22 L 78,50 Z"
                fill="none"
                stroke="#fff"
                strokeWidth="0.5"
              />
              {/* Bases */}
              <rect
                x="48"
                y="78"
                width="4"
                height="4"
                fill="#fff"
                transform="rotate(45 50 80)"
              />
              <rect
                x="76"
                y="48"
                width="4"
                height="4"
                fill="#fff"
                transform="rotate(45 78 50)"
              />
              <rect
                x="48"
                y="20"
                width="4"
                height="4"
                fill="#fff"
                transform="rotate(45 50 22)"
              />
              <rect
                x="20"
                y="48"
                width="4"
                height="4"
                fill="#fff"
                transform="rotate(45 22 50)"
              />
              {/* Pitcher's mound */}
              <circle cx="50" cy="55" r="4" fill="#b99470" />
              <rect x="49" y="54" width="2" height="1" fill="#fff" />
            </svg>
          </div>

          {fieldPositions.map((row) => {
            const positionCoords = FIELD_POSITIONS[row.position];
            if (!positionCoords) return null;

            const value = row.innings[currentInning] || "Open";

            return (
              <div
                key={row.position}
                className="absolute -translate-x-1/2 -translate-y-1/2 transform"
                style={positionCoords}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDrop={(e) => handleDrop(e, row.position)}
              >
                <div
                  className="flex flex-col items-center gap-1"
                  draggable={value !== "Open"}
                  onDragStart={(e) => handleDragStart(e, row.position)}
                >
                  <div className="bg-black/50 drop-shadow-md px-1.5 rounded-sm font-bold text-[11px] text-white/90">
                    {row.position}
                  </div>
                  <div className="shadow-lg">
                    <AssignmentCell
                      value={getPlayerDisplayName(roster, value)}
                      bench={false}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-surface-container-low p-4 border border-border-subtle rounded-[4px]">
        <h3 className="mb-3 font-semibold text-[13px] text-on-surface-variant uppercase tracking-[0.1em]">
          Bench (Inning {currentInning + 1})
        </h3>
        <div className="flex flex-wrap gap-3">
          {benchPositions.map((row) => {
            const value = row.innings[currentInning] || "Open";
            if (value === "Open") return null;

            return (
              <div
                key={row.position}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDrop={(e) => handleDrop(e, row.position)}
              >
                <div
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, row.position)}
                  className="cursor-pointer"
                >
                  <AssignmentCell
                    value={getPlayerDisplayName(roster, value)}
                    bench={true}
                  />
                </div>
              </div>
            );
          })}
          {benchPositions.every(
            (row) => row.innings[currentInning] === "Open",
          ) && (
            <div className="text-[14px] text-on-surface-variant italic">
              No players on the bench this inning.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
