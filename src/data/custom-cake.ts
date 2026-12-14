export const FLAVOURS = [
  { id: "strawberry", name: "Strawberry", sponge: "#f6b7c4", drip: "#e9577c", slug: "strawberry-cloud-cake" },
  { id: "chocolate", name: "Chocolate", sponge: "#6b3a24", drip: "#34180d", slug: "belgian-truffle-cake" },
  { id: "butterscotch", name: "Butterscotch", sponge: "#f3cd7c", drip: "#c8781f", slug: "butterscotch-crunch-cake" },
  { id: "mango", name: "Mango", sponge: "#ffdc8a", drip: "#ffa51a", slug: "mango-malai-cake" },
  { id: "redvelvet", name: "Red Velvet", sponge: "#a3243a", drip: "#fff1e2", slug: "red-velvet-rose-cake" },
] as const;
export const FROSTINGS = [
  { id: "cream", name: "Vanilla cream", color: "#fff4e6" },
  { id: "blush", name: "Blush", color: "#f8b4c6" },
  { id: "butter", name: "Butter yellow", color: "#ffe08a" },
  { id: "mint", name: "Mint", color: "#b5e6d8" },
] as const;
export const MESSAGE_LIMIT = 28;
