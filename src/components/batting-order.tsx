"use client";

import { RosterContext } from "@/context/roster-context";
import { BattingSlot, Player } from "@/data/lineup";
import { useContext, useState, useRef, useEffect } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export function LineupRow({
  slot,
  player,
  onInspect,
}: {
  slot: BattingSlot;
  player: Player;
  onInspect: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: slot.playerId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`items-center gap-3 grid grid-cols-[auto_minmax(0,1fr)_auto] hover:bg-surface-container-low p-3 border rounded-[4px] w-full text-left transition-colors ${
        isDragging
          ? "opacity-90 bg-surface-container-lowest z-10 relative border-text-main shadow-lg"
          : "bg-surface-container-lowest border-border-subtle"
      }`}
    >
      <div
        className="flex justify-center items-center -m-1 p-1 text-outline hover:text-text-main touch-none cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <span
          className="block text-[20px] material-symbols-outlined"
          aria-hidden="true"
        >
          drag_indicator
        </span>
      </div>
      <button
        type="button"
        className="flex items-center gap-2 min-w-0 text-left"
        onClick={onInspect}
      >
        <span
          className="flex flex-shrink-0 justify-center items-center bg-home-navy rounded-full w-8 h-8 font-mono font-semibold text-[12px] text-on-primary"
          aria-hidden="true"
        >
          {slot.slot}
        </span>
        <span className="font-semibold text-[18px] text-text-main truncate leading-6">
          {player.name}
        </span>
      </button>
      <button
        type="button"
        onClick={onInspect}
        className="flex flex-col items-end gap-2 text-right"
      >
        <span className="font-semibold text-[12px] text-on-surface-variant uppercase tracking-[0.16em]">
          Edit
        </span>
      </button>
    </div>
  );
}

export function BattingOrder() {
  const {
    roster,
    rosterById,
    openSheetFor,
    battingOrder,
    generateBattingOrder,
    updateBattingOrder,
  } = useContext(RosterContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = battingOrder.findIndex((s) => s.playerId === active.id);
      const newIndex = battingOrder.findIndex((s) => s.playerId === over.id);

      const newOrder = arrayMove(battingOrder, oldIndex, newIndex).map(
        (slot, index) => ({
          ...slot,
          slot: index + 1,
        }),
      );

      updateBattingOrder(newOrder);
    }
  }

  return (
    <section className="space-y-4 bg-surface-container-lowest p-5 border border-border-subtle rounded-lg">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2
            className="font-bold text-[24px] text-text-main leading-tight"
            style={{ fontFamily: "var(--font-archivo-narrow)" }}
          >
            Batting Order
          </h2>
          <p className="hidden md:block mt-1 text-[15px] text-on-surface-variant leading-6">
            Drag handles can now be used for reordering, and each slot can open
            the player editor.
          </p>
        </div>
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className="flex justify-center items-center hover:bg-surface-container-low rounded-full w-10 h-10 text-on-surface-variant transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
          >
            <span className="material-symbols-outlined">more_vert</span>
          </button>
          {isMenuOpen && (
            <div className="top-full right-0 z-10 absolute bg-surface-container-lowest shadow-lg mt-1 py-1 border border-border-subtle rounded-md w-48">
              <button
                type="button"
                className="hover:bg-surface-container-low px-4 py-2 w-full text-[15px] text-text-main text-left transition-colors"
                onClick={() => {
                  generateBattingOrder();
                  setIsMenuOpen(false);
                }}
              >
                Generate new lineup
              </button>
            </div>
          )}
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="space-y-3">
          <SortableContext
            items={battingOrder.map((s) => s.playerId)}
            strategy={verticalListSortingStrategy}
          >
            {battingOrder.map((slot) => {
              const player = rosterById[slot.playerId] ?? roster[0];
              return (
                <LineupRow
                  key={slot.playerId}
                  slot={slot}
                  player={player}
                  onInspect={() => openSheetFor(slot.playerId)}
                />
              );
            })}
          </SortableContext>
        </div>
      </DndContext>
    </section>
  );
}
