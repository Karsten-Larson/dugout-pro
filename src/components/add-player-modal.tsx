"use client";

import {
  FormEvent,
  SyntheticEvent,
  useContext,
  useMemo,
  useState,
} from "react";
import { RosterContext } from "@/context/roster-context";
import { Player, Position, PlayerTone } from "@/data/lineup";

export const positionOptions: Position[] = [
  "P",
  "C",
  "1B",
  "2B",
  "SS",
  "3B",
  "LF",
  "CF",
  "RF",
  "OF",
];

export type NewPlayerForm = {
  name: string;
  jersey: string;
  positions: Position[];
  active?: boolean;
  hitting: number;
  fielding: number;
  speed: number;
};

export const defaultNewPlayerForm: NewPlayerForm = {
  name: "",
  jersey: "",
  positions: [],
  active: true,
  hitting: 1,
  fielding: 1,
  speed: 1,
};

export function buildInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return "NP";
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function getPlayerTone(
  hitting: number,
  fielding: number,
  speed: number,
): PlayerTone {
  const avg = (hitting + fielding + speed) / 3;
  if (avg >= 4) {
    return "starter";
  }
  if (avg >= 3) {
    return "secondary";
  }
  return "warning";
}

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function InteractiveStarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex justify-between sm:justify-start items-center sm:gap-1 w-full h-16 sm:h-11 text-clay-orange">
      {Array.from({ length: 5 }, (_, index) => {
        const starValue = index + 1;
        const filled = index < value;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onChange(starValue)}
            className="flex justify-center items-center p-1 sm:p-0 focus:outline-none hover:scale-110 transition-transform"
            aria-label={`Rate ${starValue} stars`}
          >
            <span
              className="sm:!text-3xl !text-5xl leading-none material-symbols-outlined"
              style={{
                fontVariationSettings: filled ? '"FILL" 1' : '"FILL" 0',
              }}
              aria-hidden="true"
            >
              star
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function PlayerForm({
  initialData = defaultNewPlayerForm,
  playerIdToExclude,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  initialData?: NewPlayerForm;
  playerIdToExclude?: string;
  onSubmit: (data: NewPlayerForm) => void;
  onCancel: () => void;
  submitLabel: string;
}) {
  const { roster } = useContext(RosterContext);
  const [form, setForm] = useState<NewPlayerForm>(initialData);
  const [formError, setFormError] = useState("");

  const jerseyNumbers = useMemo(
    () =>
      new Set(
        roster
          .filter((p) => p.id !== playerIdToExclude)
          .map((player) => player.jersey),
      ),
    [roster, playerIdToExclude],
  );

  const togglePosition = (position: Position) => {
    setForm((current) => ({
      ...current,
      positions: current.positions.includes(position)
        ? current.positions.filter((item) => item !== position)
        : [...current.positions, position],
    }));
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedName = form.name.trim();
    const normalizedJersey = form.jersey.trim();

    if (!normalizedName) {
      setFormError("Player name is required.");
      return;
    }

    if (!normalizedJersey) {
      setFormError("Jersey number is required.");
      return;
    }

    if (form.positions.length === 0) {
      setFormError("Select at least one position.");
      return;
    }

    if (jerseyNumbers.has(normalizedJersey)) {
      setFormError("That jersey number is already in use.");
      return;
    }

    onSubmit({
      ...form,
      name: normalizedName,
      jersey: normalizedJersey,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 px-4 sm:px-6 py-4 sm:py-6 max-h-[calc(90vh-5rem)] overflow-y-auto"
    >
      <div className="gap-4 grid sm:grid-cols-2">
        <label className="space-y-2">
          <span className="font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-xs">
            Full Name
          </span>
          <input
            type="text"
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
            placeholder="Jordan Lee"
            className="bg-surface-container-lowest px-3 border border-border-subtle rounded-sm w-full h-11 text-text-main"
          />
        </label>

        <label className="space-y-2">
          <span className="font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-xs">
            Jersey Number
          </span>
          <input
            type="text"
            value={form.jersey}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                jersey: event.target.value,
              }))
            }
            placeholder="27"
            className="bg-surface-container-lowest px-3 border border-border-subtle rounded-sm w-full h-11 text-text-main"
          />
        </label>
      </div>

      <div className="mt-4">
        <p className="font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-[0.18em]">
          Positions
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {positionOptions.map((position) => {
            const selected = form.positions.includes(position);
            return (
              <button
                key={position}
                type="button"
                onClick={() => togglePosition(position)}
                aria-pressed={selected}
                className={`inline-flex items-center px-3 h-9 border rounded-sm font-mono text-sm uppercase tracking-sm transition-colors ${
                  selected
                    ? "border-turf-green bg-turf-green text-white"
                    : "border-border-subtle bg-surface-container-lowest text-on-surface-variant"
                }`}
              >
                {position}
              </button>
            );
          })}
        </div>
      </div>

      <div className="gap-3 grid sm:grid-cols-3 mt-4">
        <div className="space-y-2">
          <span className="block font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-xs">
            Hitting
          </span>
          <InteractiveStarRating
            value={form.hitting}
            onChange={(val) =>
              setForm((current) => ({
                ...current,
                hitting: val,
              }))
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-[0.18em]">
            Fielding
          </span>
          <InteractiveStarRating
            value={form.fielding}
            onChange={(val) =>
              setForm((current) => ({
                ...current,
                fielding: val,
              }))
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-[0.18em]">
            Speed
          </span>
          <InteractiveStarRating
            value={form.speed}
            onChange={(val) =>
              setForm((current) => ({
                ...current,
                speed: val,
              }))
            }
          />
        </div>
      </div>

      {formError ? (
        <p className="mt-4 font-medium text-md text-red-600">{formError}</p>
      ) : null}

      <div className="flex sm:flex-row flex-col-reverse justify-end gap-3 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex justify-center items-center bg-surface-container-lowest hover:bg-surface-container-low px-4 border border-border-subtle rounded-sm h-11 font-semibold text-text-main transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex justify-center items-center bg-home-navy hover:bg-primary-container px-4 rounded-sm h-11 font-semibold text-on-primary transition-colors"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export function AddPlayerModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { setRoster } = useContext(RosterContext);

  const handleAddPlayer = (data: NewPlayerForm) => {
    const slug = toSlug(data.name) || "new-player";
    const uniqueId = `${slug}-${Date.now()}`;

    const newPlayer: Player = {
      id: uniqueId,
      name: data.name,
      initials: buildInitials(data.name),
      jersey: data.jersey,
      positions: data.positions,
      active: true,
      tone: getPlayerTone(data.hitting, data.fielding, data.speed),
      hitting: data.hitting,
      fielding: data.fielding,
      speed: data.speed,
    };

    setRoster((current) => [...current, newPlayer]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="z-50 fixed inset-0 flex justify-center items-center px-4 sm:px-6 py-4 sm:py-6 bg-text-main/55"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close add player modal"
        onClick={onClose}
      />
      <section className="z-10 relative bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-border-subtle rounded-md sm:rounded-lg w-full sm:max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-border-subtle border-b">
          <div>
            <p className="font-mono font-semibold text-on-surface-variant text-xs uppercase tracking-md">
              Roster
            </p>
            <h2
              className="font-bold text-text-main text-lg leading-tight"
              style={{ fontFamily: "var(--font-archivo-narrow)" }}
            >
              Add Player
            </h2>
          </div>
          <button
            type="button"
            className="flex justify-center items-center bg-surface-container-lowest hover:bg-surface-container-low border border-border-subtle rounded-full w-12 h-12 text-on-surface-variant transition-colors"
            onClick={onClose}
            aria-label="Close"
          >
            <span
              className="text-lg material-symbols-outlined"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </div>

        <PlayerForm
          onSubmit={handleAddPlayer}
          onCancel={onClose}
          submitLabel="Add Player"
        />
      </section>
    </div>
  );
}
