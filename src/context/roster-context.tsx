"use client";

import {
  BattingSlot,
  DefensiveRow,
  Player,
  defensiveRows as initialDefensiveRows,
  players,
} from "@/data/lineup";
import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type RosterContextType = {
  roster: Player[];
  setRoster: (updater: (current: Player[]) => Player[]) => void;
  selectedPlayerId: string;
  setSelectedPlayerId: (playerId: string) => void;
  selectedPlayer: Player;
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
  rosterById: Record<string, Player>;
  togglePlayer: (playerId: string) => void;
  openSheetFor: (playerId: string) => void;
  battingOrder: BattingSlot[];
  generateBattingOrder: () => void;
  updateBattingOrder: (newOrder: BattingSlot[]) => void;
  defensiveRows: DefensiveRow[];
  updateDefensiveRows: (newRows: DefensiveRow[]) => void;
};

const rosterContext = {} as RosterContextType;

export const RosterContext = createContext<RosterContextType>(rosterContext);

export function RosterProvider({ children }: { children: ReactNode }) {
  const [roster, setRoster] = useState<Player[]>(players);
  const [selectedPlayerId, setSelectedPlayerId] = useState(players[0].id);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [battingOrder, setBattingOrder] = useState<BattingSlot[]>(
    players
      .filter((player) => player.active)
      .map((player, index) => ({
        playerId: player.id,
        slot: index + 1,
      })),
  );

  // Initialize with exactly 6 innings to accommodate the UI requirements
  const [defensiveRows, setDefensiveRows] = useState<DefensiveRow[]>(
    initialDefensiveRows.map((row) => {
      const innings = [...row.innings];
      while (innings.length < 6) innings.push("Open");
      return { ...row, innings };
    }),
  );

  // Sync batting order and defensive rows with active players in the roster
  useEffect(() => {
    const activePlayers = roster.filter((player) => player.active);
    const activePlayerIds = new Set(activePlayers.map((p) => p.id));
    const activePlayerInitials = new Set(activePlayers.map((p) => p.initials));

    // 1. Sync batting order
    setBattingOrder((currentOrder) => {
      let newOrder = currentOrder
        .filter((slot) => activePlayerIds.has(slot.playerId))
        .map((slot, index) => {
          slot.slot = index + 1; // Reassign slot numbers after filtering
          return slot;
        });

      activePlayers.forEach((player) => {
        if (!newOrder.some((slot) => slot.playerId === player.id)) {
          newOrder.push({
            playerId: player.id,
            slot: newOrder.length + 1,
          });
        }
      });
      return newOrder;
    });

    // 2. Sync defensive rows
    setDefensiveRows((currentRows) => {
      // Create a deep copy to mutate safely
      const newRows: DefensiveRow[] = currentRows.map((row) => ({
        ...row,
        innings: [...row.innings],
      }));

      // Remove inactive players from defensive rows (replace with "Open")
      newRows.forEach((row) => {
        row.innings = row.innings.map((playerIdOrInitials) => {
          if (playerIdOrInitials === "Open") return "Open";
          const player = roster.find(
            (p) =>
              p.id === playerIdOrInitials || p.initials === playerIdOrInitials,
          );
          if (player && activePlayerIds.has(player.id)) {
            return playerIdOrInitials;
          }
          return "Open";
        });
      });

      // Add newly active players to the grid based on preferences and playtime rules
      // (Future extension: apply more complex league rules for play time here)
      const inningsCount = newRows[0]?.innings.length || 6;

      activePlayers.forEach((player) => {
        for (let i = 0; i < inningsCount; i++) {
          const isPlayingThisInning = newRows.some(
            (row) =>
              row.innings[i] === player.id ||
              row.innings[i] === player.initials,
          );

          if (!isPlayingThisInning) {
            let assigned = false;

            // Try preferred positions first
            for (const pos of player.positions) {
              const row = newRows.find((r) => r.position === pos);
              if (row && row.innings[i] === "Open") {
                row.innings[i] = player.initials;
                assigned = true;
                break;
              }
            }

            // Fallback 1: Any non-bench "Open" spot
            if (!assigned) {
              const openRow = newRows.find(
                (r) => r.innings[i] === "Open" && !r.bench,
              );
              if (openRow) {
                openRow.innings[i] = player.initials;
                assigned = true;
              }
            }

            // Fallback 2: Bench
            if (!assigned) {
              const benchRow = newRows.find((r) => r.bench);
              if (benchRow && benchRow.innings[i] === "Open") {
                benchRow.innings[i] = player.initials;
              }
            }
          }
        }
      });

      return newRows;
    });
  }, [roster]);

  const generateBattingOrder = () => {
    let activePlayers = [...roster].filter((player) => player.active);

    // Randomize order to add some variability, but keep the best hitters near the top on average
    activePlayers = [...activePlayers].sort(() => Math.random() - 0.5);

    // Sort descending by hitting ability, then speed
    activePlayers.sort((a, b) => {
      if (b.hitting !== a.hitting) {
        return b.hitting - a.hitting;
      }
      return b.speed - a.speed;
    });

    // Randomly swap a few players to avoid the exact same order every time, but generally the same
    activePlayers = [...activePlayers].sort(() => Math.random() - 0.2);

    const newOrder: BattingSlot[] = activePlayers.map((player, index) => ({
      playerId: player.id,
      slot: index + 1,
    }));
    setBattingOrder(newOrder);
  };

  const selectedPlayer = useMemo(
    () => roster.find((player) => player.id === selectedPlayerId) ?? roster[0],
    [roster, selectedPlayerId],
  );

  const rosterById = useMemo(
    () =>
      Object.fromEntries(roster.map((player) => [player.id, player] as const)),
    [roster],
  );

  const togglePlayer = (playerId: string) => {
    setRoster((currentRoster: Player[]) =>
      currentRoster.map((player) =>
        player.id === playerId ? { ...player, active: !player.active } : player,
      ),
    );
  };

  const openSheetFor = (playerId: string) => {
    setSelectedPlayerId(playerId);
    setSheetOpen(true);
  };

  const rosterContextValue: RosterContextType = {
    roster,
    setRoster,
    selectedPlayerId,
    setSelectedPlayerId,
    selectedPlayer,
    sheetOpen,
    setSheetOpen,
    rosterById,
    togglePlayer,
    openSheetFor,
    battingOrder,
    generateBattingOrder,
    updateBattingOrder: setBattingOrder,
    defensiveRows,
    updateDefensiveRows: setDefensiveRows,
  };

  return (
    <RosterContext.Provider value={rosterContextValue}>
      {children}
    </RosterContext.Provider>
  );
}
