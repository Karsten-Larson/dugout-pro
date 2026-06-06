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
    setDefensiveRows(() => {
      const activePlayers = roster.filter((player) => player.active);
      const inningsCount = 9; // Generate up to 9 innings

      const ALL_POSITIONS = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"];
      const DROP_ORDER = ["RF", "LF", "CF", "3B", "2B", "1B", "SS", "C", "P"];

      const fieldersCount = Math.min(activePlayers.length, 9);
      const openPositionsCount = 9 - fieldersCount;
      const positionsToDrop = DROP_ORDER.slice(0, openPositionsCount);
      const availablePositions = ALL_POSITIONS.filter(
        (pos) => !positionsToDrop.includes(pos),
      );

      const benchCount = Math.max(0, activePlayers.length - 9);

      const playerBenchCount: Record<string, number> = {};
      activePlayers.forEach((p) => (playerBenchCount[p.id] = 0));

      const newRowsMap: Record<string, string[]> = {};
      ALL_POSITIONS.forEach(
        (pos) => (newRowsMap[pos] = Array(inningsCount).fill("Open")),
      );

      const benchRowsMap: Record<string, string[]> = {};
      for (let b = 0; b < benchCount; b++) {
        benchRowsMap[`Bench ${b + 1}`] = Array(inningsCount).fill("Open");
      }

      for (let i = 0; i < inningsCount; i++) {
        const sortedForBench = [...activePlayers].sort((a, b) => {
          if (playerBenchCount[a.id] !== playerBenchCount[b.id]) {
            return playerBenchCount[a.id] - playerBenchCount[b.id];
          }
          return a.fielding - b.fielding;
        });

        const benchedPlayers = sortedForBench.slice(0, benchCount);
        const playingPlayers = sortedForBench.slice(benchCount);

        benchedPlayers.forEach((p, index) => {
          playerBenchCount[p.id]++;
          benchRowsMap[`Bench ${index + 1}`][i] = p.initials;
        });

        const sortedForFielding = [...playingPlayers].sort(
          (a, b) => b.fielding - a.fielding,
        );

        const unassignedPositions = new Set(availablePositions);
        const assignedPlayers = new Set<string>();

        // Pass 1: Try to assign to preferred positions
        sortedForFielding.forEach((player) => {
          for (const prefPos of player.positions) {
            if (unassignedPositions.has(prefPos)) {
              newRowsMap[prefPos][i] = player.initials;
              unassignedPositions.delete(prefPos);
              assignedPlayers.add(player.id);
              break;
            }
          }
        });

        // Pass 2: Assign remaining players to remaining positions
        const remainingPlayers = sortedForFielding.filter(
          (p) => !assignedPlayers.has(p.id),
        );
        const remainingPositions = Array.from(unassignedPositions);

        remainingPlayers.forEach((player, index) => {
          if (index < remainingPositions.length) {
            const pos = remainingPositions[index];
            newRowsMap[pos][i] = player.initials;
          }
        });
      }

      const finalRows: DefensiveRow[] = [];
      ALL_POSITIONS.forEach((pos) => {
        finalRows.push({ position: pos, innings: newRowsMap[pos] });
      });

      if (benchCount > 0) {
        Object.keys(benchRowsMap).forEach((benchName) => {
          finalRows.push({
            position: benchName,
            innings: benchRowsMap[benchName],
            bench: true,
          });
        });
      } else {
        finalRows.push({
          position: "Bench",
          innings: Array(inningsCount).fill("Open"),
          bench: true,
        });
      }

      return finalRows;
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
