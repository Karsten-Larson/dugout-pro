"use client";

import { BattingSlot, Player, players } from "@/data/lineup";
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

  // Sync batting order with active players in the roster
  useEffect(() => {
    setBattingOrder((currentOrder) => {
      const activePlayers = roster.filter((player) => player.active);
      const activePlayerIds = new Set(activePlayers.map((p) => p.id));

      // Remove players from the order who are no longer active
      let newOrder = currentOrder
        .filter((slot) => activePlayerIds.has(slot.playerId))
        .map((slot, index) => {
          slot.slot = index + 1; // Reassign slot numbers after filtering
          return slot;
        });

      // Add new active players to the end of the order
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
  };

  return (
    <RosterContext.Provider value={rosterContextValue}>
      {children}
    </RosterContext.Provider>
  );
}
