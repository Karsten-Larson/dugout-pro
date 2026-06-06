"use client";

import { useContext, useMemo } from "react";
import { RosterContext } from "@/context/roster-context";

export function PlayingTime() {
  const { roster, defensiveRows } = useContext(RosterContext);

  const stats = useMemo(() => {
    const activePlayers = roster.filter((p) => p.active);

    return activePlayers.map((player) => {
      let inningsPlayed = 0;
      const positionCounts: Record<string, number> = {};

      defensiveRows.forEach((row) => {
        row.innings.forEach((val) => {
          if (val === player.id || val === player.initials) {
            if (!row.bench) {
              inningsPlayed++;
            }
            const posName = row.bench ? "Bench" : row.position;
            positionCounts[posName] = (positionCounts[posName] || 0) + 1;
          }
        });
      });

      const positions = Object.entries(positionCounts)
        .sort((a, b) => {
          if (a[0] === "Bench") return 1;
          if (b[0] === "Bench") return -1;
          return b[1] - a[1];
        })
        .map(([pos, count]) => ({ pos, count }));

      return {
        player,
        inningsPlayed,
        positions,
      };
    });
  }, [roster, defensiveRows]);

  return (
    <section className="space-y-4 bg-surface-container-lowest shadow-[0_16px_32px_rgba(4,22,47,0.06)] p-5 border border-border-subtle rounded-[4px]">
      <div className="flex justify-between items-center">
        <h2
          className="font-bold text-[24px] text-text-main leading-tight"
          style={{ fontFamily: "var(--font-archivo-narrow)" }}
        >
          Playing Time & Positions
        </h2>
      </div>

      <div className="bg-surface-container-low border border-border-subtle rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-sm border-separate border-spacing-0">
            <thead>
              <tr className="bg-home-navy text-on-primary">
                <th className="left-0 z-10 sticky bg-home-navy px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-left uppercase tracking-[0.18em]">
                  Player
                </th>
                <th className="px-4 py-3 border-home-navy border-b w-24 font-semibold text-[12px] text-center uppercase tracking-[0.18em]">
                  Innings
                </th>
                <th className="px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-left uppercase tracking-[0.18em]">
                  Positions Played
                </th>
              </tr>
            </thead>
            <tbody>
              {stats.map(({ player, inningsPlayed, positions }) => (
                <tr key={player.id} className="bg-surface">
                  <td className="left-0 z-10 sticky bg-surface px-4 py-3 border-border-subtle border-b font-medium text-[14px]">
                    {player.name}
                  </td>
                  <td className="px-4 py-3 border-border-subtle border-b font-mono text-[14px] text-center">
                    {inningsPlayed}
                  </td>
                  <td className="px-4 py-3 border-border-subtle border-b text-[14px]">
                    {positions.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {positions.map(({ pos, count }) => (
                          <span
                            key={pos}
                            className={`px-2 py-0.5 border border-border-subtle rounded-[4px] font-mono text-[12px] ${
                              pos === "Bench"
                                ? "bg-surface-container-low text-on-surface-variant"
                                : "bg-surface-dim text-on-surface"
                            }`}
                          >
                            {pos}: {count}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-on-surface-variant italic">
                        None
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
