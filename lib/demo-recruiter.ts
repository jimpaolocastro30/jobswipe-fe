export type Shortlist = {
  id: string;
  name: string;
  candidates: number;
  client: string;
  updated: string;
};

export const demoShortlists: Shortlist[] = [
  {
    id: "sl1",
    name: "Staff engineers · EU remote",
    candidates: 14,
    client: "Northwind Labs",
    updated: "Today",
  },
  {
    id: "sl2",
    name: "Design leads · Figma heavy",
    candidates: 9,
    client: "Aurora Studio",
    updated: "Yesterday",
  },
  {
    id: "sl3",
    name: "Founding backend",
    candidates: 6,
    client: "Signal Foundry",
    updated: "May 10",
  },
];

export type SavedSearch = {
  id: string;
  name: string;
  alerts: "on" | "off";
  lastRun: string;
};

export const demoSavedSearches: SavedSearch[] = [
  {
    id: "q1",
    name: "React + Nest · $90–130/hr · remote",
    alerts: "on",
    lastRun: "2h ago",
  },
  {
    id: "q2",
    name: "Product design · Berlin hybrid",
    alerts: "off",
    lastRun: "Yesterday",
  },
];

export type ClientAccount = {
  id: string;
  name: string;
  seats: number;
  health: "good" | "watch" | "risk";
  lastTouch: string;
};

export const demoClients: ClientAccount[] = [
  {
    id: "c1",
    name: "Northwind Labs",
    seats: 6,
    health: "good",
    lastTouch: "Weekly standup",
  },
  {
    id: "c2",
    name: "Aurora Studio",
    seats: 2,
    health: "watch",
    lastTouch: "Renewal in 22d",
  },
  {
    id: "c3",
    name: "Vertex Pay",
    seats: 12,
    health: "good",
    lastTouch: "QBR scheduled",
  },
  {
    id: "c4",
    name: "Rogue Labs",
    seats: 1,
    health: "risk",
    lastTouch: "Chargeback opened",
  },
];
