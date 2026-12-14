export type Gesture = "wave" | "point" | "cheer";
export type Mood = "happy" | "wink" | "wow";
export interface Pose { gesture: Gesture; mood: Mood; message: string; side: "left" | "right" }
/** Mutable state shared with the render loop, so scrolling never re-renders React. */
export interface Rig { gesture: Gesture; mood: Mood; target: HTMLElement | null; hop: number }

export const POSES: Record<string, Pose> = {
  hero: { gesture: "wave", mood: "happy", side: "right", message: "Hi, I'm Mithu! Let's plan something sweet." },
  categories: { gesture: "point", mood: "happy", side: "right", message: "Pick an aisle. Cakes are my favourite." },
  bestsellers: { gesture: "point", mood: "wow", side: "left", message: "Look at this one. Everyone loves it!" },
  essentials: { gesture: "point", mood: "happy", side: "right", message: "Don't forget the candles!" },
  chocolates: { gesture: "point", mood: "wow", side: "left", message: "Truffles… I'm trying to be strong." },
  namkeen: { gesture: "point", mood: "wink", side: "right", message: "Something salty to balance the sweet." },
  decor: { gesture: "cheer", mood: "happy", side: "left", message: "Balloons make it official!" },
  combos: { gesture: "point", mood: "wow", side: "right", message: "Biggest savings are right here." },
  custom: { gesture: "point", mood: "wink", side: "right", message: "Put their name on it!" },
  perks: { gesture: "cheer", mood: "wow", side: "left", message: "Points and birthday reminders. Yes please!" },
  reviews: { gesture: "wave", mood: "happy", side: "left", message: "Happy parties are the best part." },
  newsletter: { gesture: "point", mood: "wink", side: "right", message: "Join the list, I'll save you a slice." },
  footer: { gesture: "wave", mood: "happy", side: "right", message: "Bye for now. Come back hungry!" },
};
