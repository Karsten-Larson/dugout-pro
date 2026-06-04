"use client";

import { useContext, useState } from "react";
import { AssignmentCell } from "./lineup/lineup-components";
import { RosterContext } from "@/context/roster-context";
import { Player } from "@/data/lineup";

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

export function DefensiveGrid() {
  const [inningsCount, setInningsCount] = useState(6);
  const { defensiveRows, roster } = useContext(RosterContext);

  return (
    <section className="space-y-4 bg-surface-container-lowest shadow-[0_16px_32px_rgba(4,22,47,0.06)] p-5 border border-border-subtle rounded-[4px]">
      <div className="flex justify-between items-center">
        <h2
          className="font-bold text-[24px] text-text-main leading-tight"
          style={{ fontFamily: "var(--font-archivo-narrow)" }}
        >
          Defensive Grid
        </h2>
        <div className="flex items-center gap-2">
          <label
            htmlFor="innings-select"
            className="font-semibold text-[13px] text-on-surface-variant uppercase tracking-[0.1em]"
          >
            Innings:
          </label>
          <select
            id="innings-select"
            value={inningsCount}
            onChange={(e) => setInningsCount(Number(e.target.value))}
            className="bg-surface px-2 py-1 border border-border-subtle focus:border-brand-primary rounded-[4px] outline-none text-[13px] text-text-main"
          >
            {[3, 4, 5, 6, 7, 8, 9].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-surface-container-low border border-border-subtle rounded-[4px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0">
            <thead>
              <tr className="bg-home-navy text-on-primary">
                <th className="left-0 z-10 sticky bg-home-navy px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-left uppercase tracking-[0.18em]">
                  <span className="hidden lg:block">Position</span>
                </th>
                {Array.from({ length: inningsCount }).map((_, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-center uppercase tracking-[0.18em]"
                  >
                    {i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {defensiveRows.map((row) => (
                <tr key={row.position} className="bg-surface">
                  <th
                    scope="row"
                    className="left-0 z-10 sticky bg-surface px-4 py-3 border-border-subtle border-b font-semibold text-[13px] text-left uppercase tracking-[0.16em]"
                  >
                    {row.position}
                  </th>
                  {Array.from({ length: inningsCount }).map((_, index) => {
                    const value = row.innings[index] || "Open";
                    return (
                      <td
                        key={`${row.position}-${index}`}
                        className="px-4 py-3 border-border-subtle border-b text-center"
                      >
                        <AssignmentCell
                          value={getPlayerDisplayName(roster, value)}
                          bench={row.bench}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
