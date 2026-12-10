/**
 * Who is what to whom, as Valmiki tells it. Characters are named by their
 * English names (their ids). Each tie names what `a` is to `b` and what `b`
 * is to `a`, so either side can be described from its own point of view.
 *
 * Only ties the epic itself establishes are listed: no later embellishments.
 */

export type TieKind = "family" | "bond" | "conflict";

/** Translated in the UI dictionary, under `family.relations`. */
export type RelationKey =
  | "father"
  | "mother"
  | "son"
  | "sons"
  | "husband"
  | "wife"
  | "brother"
  | "sister"
  | "stepmother"
  | "stepson"
  | "teacher"
  | "pupil"
  | "pupils"
  | "guardian"
  | "inHisCare"
  | "friend"
  | "defender"
  | "friendsKin"
  | "minister"
  | "king"
  | "devotee"
  | "lord"
  | "messenger"
  | "lordsWife"
  | "counsellor"
  | "companion"
  | "ally"
  | "protector"
  | "captor"
  | "captive"
  | "enemy"
  | "slayer"
  | "foe";

export interface Tie {
  a: string;
  b: string;
  kind: TieKind;
  /** What `a` is to `b`. */
  aIs: RelationKey;
  /** What `b` is to `a`. */
  bIs: RelationKey;
  /** How far the line bows, as a share of its length; negative bows the other way. */
  bend?: number;
}

export const ties: Tie[] = [
  // Ayodhya: the royal family.
  { a: "Dasharatha", b: "Rama", kind: "family", aIs: "father", bIs: "son", bend: -0.4 },
  { a: "Dasharatha", b: "Lakshmana", kind: "family", aIs: "father", bIs: "son" },
  { a: "Dasharatha", b: "Bharata", kind: "family", aIs: "father", bIs: "son", bend: -0.2 },
  { a: "Dasharatha", b: "Kaikeyi", kind: "family", aIs: "husband", bIs: "wife" },
  { a: "Kaikeyi", b: "Bharata", kind: "family", aIs: "mother", bIs: "son" },
  { a: "Kaikeyi", b: "Rama", kind: "family", aIs: "stepmother", bIs: "stepson" },
  { a: "Rama", b: "Sita", kind: "family", aIs: "husband", bIs: "wife" },
  { a: "Rama", b: "Lakshmana", kind: "family", aIs: "brother", bIs: "brother" },
  { a: "Rama", b: "Bharata", kind: "family", aIs: "brother", bIs: "brother" },
  { a: "Rama", b: "Lava & Kusha", kind: "family", aIs: "father", bIs: "sons" },
  { a: "Sita", b: "Lava & Kusha", kind: "family", aIs: "mother", bIs: "sons" },

  // Sages.
  { a: "Vishwamitra", b: "Rama", kind: "bond", aIs: "teacher", bIs: "pupil" },
  { a: "Valmiki", b: "Lava & Kusha", kind: "bond", aIs: "teacher", bIs: "pupils" },
  { a: "Valmiki", b: "Sita", kind: "bond", aIs: "guardian", bIs: "inHisCare" },

  // Friends of the forest.
  { a: "Jatayu", b: "Dasharatha", kind: "bond", aIs: "friend", bIs: "friend" },
  { a: "Jatayu", b: "Sita", kind: "bond", aIs: "defender", bIs: "friendsKin" },
  { a: "Hanuman", b: "Sugriva", kind: "bond", aIs: "minister", bIs: "king" },
  { a: "Hanuman", b: "Rama", kind: "bond", aIs: "devotee", bIs: "lord" },
  { a: "Hanuman", b: "Sita", kind: "bond", aIs: "messenger", bIs: "lordsWife" },
  { a: "Sugriva", b: "Rama", kind: "bond", aIs: "friend", bIs: "friend", bend: -0.4 },
  { a: "Jambavan", b: "Sugriva", kind: "bond", aIs: "counsellor", bIs: "king" },
  { a: "Jambavan", b: "Hanuman", kind: "bond", aIs: "companion", bIs: "companion", bend: -0.4 },
  { a: "Vibhishana", b: "Rama", kind: "bond", aIs: "ally", bIs: "protector" },

  // Lanka: Ravana's family.
  { a: "Ravana", b: "Shurpanakha", kind: "family", aIs: "brother", bIs: "sister" },
  { a: "Ravana", b: "Kumbhakarna", kind: "family", aIs: "brother", bIs: "brother" },
  { a: "Ravana", b: "Vibhishana", kind: "family", aIs: "brother", bIs: "brother" },
  { a: "Ravana", b: "Indrajit", kind: "family", aIs: "father", bIs: "son" },

  // The war.
  { a: "Ravana", b: "Sita", kind: "conflict", aIs: "captor", bIs: "captive" },
  { a: "Ravana", b: "Rama", kind: "conflict", aIs: "enemy", bIs: "enemy", bend: -0.4 },
  { a: "Ravana", b: "Jatayu", kind: "conflict", aIs: "slayer", bIs: "foe", bend: -0.3 },
  { a: "Rama", b: "Kumbhakarna", kind: "conflict", aIs: "slayer", bIs: "foe" },
  { a: "Lakshmana", b: "Indrajit", kind: "conflict", aIs: "slayer", bIs: "foe", bend: 0.3 },
  { a: "Lakshmana", b: "Shurpanakha", kind: "conflict", aIs: "foe", bIs: "foe", bend: -0.4 },
];

/**
 * Where each person sits on the map, in percent of its width and height:
 * Ayodhya on the left, the forest allies across the top, Lanka on the right,
 * with Sita between Rama and Ravana.
 */
export const mapPositions: Record<string, { x: number; y: number }> = {
  Dasharatha: { x: 10, y: 22 },
  Kaikeyi: { x: 9, y: 52 },
  Bharata: { x: 12, y: 82 },
  Rama: { x: 30, y: 52 },
  Lakshmana: { x: 30, y: 86 },
  "Lava & Kusha": { x: 47, y: 80 },
  Sita: { x: 50, y: 56 },
  Valmiki: { x: 63, y: 81 },
  Vishwamitra: { x: 20, y: 36 },
  Jatayu: { x: 40, y: 14 },
  Hanuman: { x: 56, y: 24 },
  Sugriva: { x: 70, y: 10 },
  Jambavan: { x: 84, y: 12 },
  Vibhishana: { x: 70, y: 44 },
  Ravana: { x: 80, y: 64 },
  Shurpanakha: { x: 93, y: 40 },
  Kumbhakarna: { x: 93, y: 82 },
  Indrajit: { x: 82, y: 90 },
};
