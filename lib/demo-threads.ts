export type DemoThread = {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
  unread: number;
};

export const demoThreads: DemoThread[] = [
  {
    id: "t1",
    title: "Northwind Labs · Contract",
    preview: "Can you start discovery next week?",
    updatedAt: "2m ago",
    unread: 1,
  },
  {
    id: "t2",
    title: "Aurora Studio · Design",
    preview: "Shared Figma for swipe flow v3.",
    updatedAt: "1h ago",
    unread: 0,
  },
  {
    id: "t3",
    title: "Signal Foundry · DevRel",
    preview: "Deck looks great — minor tweaks.",
    updatedAt: "Yesterday",
    unread: 0,
  },
];
