"use client";

import { useContext, useState } from "react";

import { defensiveRows, players } from "@/data/lineup";
import { AssignmentCell, InfoCard } from "./lineup-components";
import { Roster } from "../roster";
import { BattingOrder } from "../batting-order";
import { RosterContext } from "@/context/roster-context";
import { DefensiveGrid } from "../defensive-grid";
import { FieldView } from "../field-view";

export function LineupDashboard() {
  const { roster, battingOrder } = useContext(RosterContext);

  const activeRosterCount = roster.filter((player) => player.active).length;
  const inactiveRosterCount = roster.length - activeRosterCount;

  return (
    <div className="flex flex-col mx-auto w-full max-w-7xl min-h-screen">
      <main className="flex-1 px-4 md:px-8 py-4 md:py-6">
        <div className="gap-6 grid xl:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
          <section className="space-y-6">
            <div className="bg-surface-container-lowest shadow-[0_16px_32px_rgba(4,22,47,0.06)] p-5 border border-border-subtle rounded-[4px]">
              <div className="flex lg:flex-row flex-col lg:justify-between lg:items-end gap-4">
                <div className="space-y-3 max-w-2xl">
                  <h2
                    className="font-bold text-[30px] text-text-main md:text-[40px] leading-tight"
                    style={{ fontFamily: "var(--font-archivo-narrow)" }}
                  >
                    Build the order, rotate the defense, and keep the bench
                    visible.
                  </h2>
                  <p className="max-w-2xl text-[16px] text-on-surface-variant md:text-[18px] leading-7 md:leading-8">
                    This starter page is wired for real data. Swap in your
                    roster, connect persistence, and expand the lineup flow
                    without changing the visual language.
                  </p>
                </div>
              </div>
              <div className="gap-3 grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 mt-2 w-full">
                <InfoCard
                  label="Active roster"
                  value={`${activeRosterCount}`}
                  detail={`${inactiveRosterCount} players held back today.`}
                />
                <InfoCard
                  label="Lineup slots"
                  value={`${battingOrder.length}`}
                  detail="Editable batting order with drag-ready handles."
                />
                <InfoCard
                  label="Defense"
                  value={`${defensiveRows.length - 1} + bench`}
                  detail="Three innings mapped with a bench row at the bottom."
                />
              </div>
            </div>

            <Roster preview={true} />

            <BattingOrder />
          </section>

          <aside className="xl:top-24 xl:sticky xl:self-start space-y-6">
            <FieldView />

            <section className="space-y-4 bg-surface-container-lowest p-5 border border-border-subtle rounded-[4px]">
              <div>
                <h2
                  className="font-bold text-[24px] text-text-main leading-tight"
                  style={{ fontFamily: "var(--font-archivo-narrow)" }}
                >
                  Quick Notes
                </h2>
                <p className="mt-1 text-[15px] text-on-surface-variant leading-6">
                  This area is intentionally small so you can wire game-state,
                  injuries, or export actions later.
                </p>
              </div>

              <div className="gap-3 grid sm:grid-cols-2 xl:grid-cols-1">
                <InfoCard
                  label="Ready now"
                  value={`${activeRosterCount}`}
                  detail="Players available for the first inning."
                />
                <InfoCard
                  label="Reserves"
                  value={`${inactiveRosterCount}`}
                  detail="Inactive players remain visible for quick updates."
                />
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
