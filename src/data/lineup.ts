export type PlayerTone = "starter" | "secondary" | "warning";

export type Position =
  | "P"
  | "C"
  | "1B"
  | "2B"
  | "SS"
  | "3B"
  | "LF"
  | "CF"
  | "RF"
  | "OF";

export type Player = {
  id: string;
  name: string;
  initials: string;
  jersey: string;
  positions: Position[];
  active: boolean;
  tone: PlayerTone;
  hitting: number;
  fielding: number;
  speed: number;
};

export type BattingSlot = {
  slot: number;
  playerId: string;
};

export type DefensiveRow = {
  position: string;
  innings: string[];
  bench?: boolean;
};

export type NavItem = {
  label: string;
  icon: string;
  active: boolean;
  href: string;
};

export const players: Player[] = [
  {
    id: "john-doe",
    name: "John Doe",
    initials: "JD",
    jersey: "12",
    positions: ["P", "1B"],
    active: true,
    tone: "starter",
    hitting: 4,
    fielding: 5,
    speed: 3,
  },
  {
    id: "mia-carter",
    name: "Mia Carter",
    initials: "MC",
    jersey: "5",
    positions: ["2B", "SS"],
    active: true,
    tone: "starter",
    hitting: 4,
    fielding: 4,
    speed: 5,
  },
  {
    id: "leo-turner",
    name: "Leo Turner",
    initials: "LT",
    jersey: "22",
    positions: ["CF", "P"],
    active: true,
    tone: "starter",
    hitting: 5,
    fielding: 4,
    speed: 4,
  },
  {
    id: "eli-morgan",
    name: "Eli Morgan",
    initials: "EM",
    jersey: "11",
    positions: ["C", "1B"],
    active: true,
    tone: "starter",
    hitting: 4,
    fielding: 5,
    speed: 2,
  },
  {
    id: "sam-patel",
    name: "Sam Patel",
    initials: "SP",
    jersey: "18",
    positions: ["LF", "2B"],
    active: true,
    tone: "secondary",
    hitting: 3,
    fielding: 3,
    speed: 4,
  },
  {
    id: "olivia-reed",
    name: "Olivia Reed",
    initials: "OR",
    jersey: "3",
    positions: ["RF", "OF"],
    active: true,
    tone: "secondary",
    hitting: 4,
    fielding: 3,
    speed: 4,
  },
  {
    id: "noah-brooks",
    name: "Noah Brooks",
    initials: "NB",
    jersey: "9",
    positions: ["3B", "OF"],
    active: true,
    tone: "secondary",
    hitting: 3,
    fielding: 3,
    speed: 3,
  },
  {
    id: "alex-smith",
    name: "Alex Smith",
    initials: "AS",
    jersey: "7",
    positions: ["SS", "OF"],
    active: false,
    tone: "secondary",
    hitting: 3,
    fielding: 4,
    speed: 4,
  },
  {
    id: "mike-rogers",
    name: "Mike Rogers",
    initials: "MR",
    jersey: "4",
    positions: ["C", "1B"],
    active: false,
    tone: "warning",
    hitting: 2,
    fielding: 2,
    speed: 2,
  },
];
export const defensiveRows: DefensiveRow[] = [
  { position: "P", innings: ["JD", "LT", "JD"] },
  { position: "C", innings: ["EM", "EM", "MR"] },
  { position: "1B", innings: ["JD", "SP", "MR"] },
  { position: "2B", innings: ["MC", "MC", "AS"] },
  { position: "SS", innings: ["AS", "MC", "NB"] },
  { position: "3B", innings: ["NB", "JD", "NB"] },
  { position: "LF", innings: ["SP", "OR", "SP"] },
  { position: "CF", innings: ["LT", "LT", "AS"] },
  { position: "RF", innings: ["OR", "NB", "OR"] },
  { position: "Bench", innings: ["AS", "MR", "Open"], bench: true },
];

export const navItems: NavItem[] = [
  { label: "Roster", icon: "groups", active: true, href: "/roster" },
  { label: "Setup", icon: "settings_suggest", active: false, href: "/setup" },
  { label: "Lineup", icon: "grid_view", active: false, href: "/lineup" },
  { label: "Export", icon: "ios_share", active: false, href: "/export" },
];
