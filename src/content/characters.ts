import type { Character, CharacterSide } from "@/types/content";
import { paintings } from "./paintings";

/**
 * The principal figures, each cropped from one of the paintings so the
 * reader meets them as the artists painted them. `focus` is the face's
 * position in the painting (0–1 on each axis), measured against the image.
 */
export const characters: Character[] = [
  // Ayodhya: Rama's family.
  { name: "Rama", devanagari: "राम", role: "The prince", side: "ayodhya", painting: paintings.panchayatan, focus: { x: 0.493, y: 0.303 }, zoom: 4.2 },
  { name: "Sita", devanagari: "सीता", role: "His wife", side: "ayodhya", painting: paintings.panchayatan, focus: { x: 0.67, y: 0.382 }, zoom: 4.2 },
  { name: "Lakshmana", devanagari: "लक्ष्मण", role: "The ever-loyal brother", side: "ayodhya", painting: paintings.panchayatan, focus: { x: 0.8, y: 0.313 }, zoom: 4.2 },
  { name: "Bharata", devanagari: "भरत", role: "Rules in Rama's name", side: "ayodhya", painting: paintings.ayodhya, focus: { x: 0.405, y: 0.205 }, zoom: 4 },
  { name: "Dasharatha", devanagari: "दशरथ", role: "The king, his father", side: "ayodhya", painting: paintings.kaikeyi, focus: { x: 0.664, y: 0.19 }, zoom: 3.4 },
  { name: "Kaikeyi", devanagari: "कैकेयी", role: "The queen who asks for exile", side: "ayodhya", painting: paintings.kaikeyi, focus: { x: 0.715, y: 0.69 }, zoom: 2.8 },
  { name: "Lava & Kusha", devanagari: "लव कुश", role: "His twin sons", side: "ayodhya", painting: paintings.uttara, focus: { x: 0.56, y: 0.33 }, zoom: 3.4 },

  // Allies: sages, birds, monkeys and bears.
  { name: "Hanuman", devanagari: "हनुमान", role: "The devotee", side: "allies", painting: paintings.panchayatan, focus: { x: 0.186, y: 0.438 }, zoom: 4 },
  { name: "Sugriva", devanagari: "सुग्रीव", role: "The monkey king", side: "allies", painting: paintings.sugriva, focus: { x: 0.44, y: 0.44 }, zoom: 2.4 },
  { name: "Jambavan", devanagari: "जाम्बवान्", role: "The wise bear king", side: "allies", painting: paintings.vibhishana, focus: { x: 0.797, y: 0.2 }, zoom: 3.6 },
  { name: "Jatayu", devanagari: "जटायु", role: "The brave vulture", side: "allies", painting: paintings.aranya, focus: { x: 0.575, y: 0.215 }, zoom: 4 },
  { name: "Vishwamitra", devanagari: "विश्वामित्र", role: "The teacher", side: "allies", painting: paintings.bala, focus: { x: 0.863, y: 0.396 }, zoom: 5 },
  { name: "Valmiki", devanagari: "वाल्मीकि", role: "The poet", side: "allies", painting: paintings.uttara, focus: { x: 0.445, y: 0.36 }, zoom: 4 },

  // Lanka.
  { name: "Ravana", devanagari: "रावण", role: "King of Lanka", side: "lanka", painting: paintings.aranya, focus: { x: 0.665, y: 0.245 }, zoom: 4 },
  { name: "Shurpanakha", devanagari: "शूर्पणखा", role: "His sister", side: "lanka", painting: paintings.shurpanakha, focus: { x: 0.48, y: 0.47 }, zoom: 3.2 },
  { name: "Kumbhakarna", devanagari: "कुम्भकर्ण", role: "The sleeping giant", side: "lanka", painting: paintings.kumbhakarna, focus: { x: 0.477, y: 0.285 }, zoom: 2.8 },
  { name: "Indrajit", devanagari: "इन्द्रजित्", role: "Ravana's son", side: "lanka", painting: paintings.meghanada, focus: { x: 0.426, y: 0.357 }, zoom: 4 },
  { name: "Vibhishana", devanagari: "विभीषण", role: "The brother who joins Rama", side: "lanka", painting: paintings.vibhishana, focus: { x: 0.661, y: 0.232 }, zoom: 3.6 },
];

/** The three camps, in the order the story meets them. */
export const characterSides: { id: CharacterSide; title: string; devanagari: string }[] = [
  { id: "ayodhya", title: "Ayodhya", devanagari: "अयोध्या" },
  { id: "allies", title: "Friends of the forest", devanagari: "वन" },
  { id: "lanka", title: "Lanka", devanagari: "लङ्का" },
];
