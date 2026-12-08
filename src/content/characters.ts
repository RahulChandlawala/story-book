import type { Character, CharacterSide } from "@/types/content";
import { paintings } from "./paintings";

/**
 * The principal figures, each cropped from one of the paintings so the
 * reader meets them as the artists painted them. `focus` is the face's
 * position in the painting (0–1 on each axis), measured against the image.
 */
export const characters: Character[] = [
  // Ayodhya: Rama's family.
  {
    name: "Rama",
    devanagari: "राम",
    role: "The prince",
    about:
      "Eldest son of King Dasharatha, who gives up a throne to keep his father's word.",
    side: "ayodhya",
    painting: paintings.panchayatan,
    focus: { x: 0.493, y: 0.303 },
    zoom: 4.2,
  },
  {
    name: "Sita",
    devanagari: "सीता",
    role: "His wife",
    about:
      "Daughter of the Earth, found in a furrow by King Janaka. She follows Rama into exile and never bends to Ravana.",
    side: "ayodhya",
    painting: paintings.panchayatan,
    focus: { x: 0.67, y: 0.382 },
    zoom: 4.2,
  },
  {
    name: "Lakshmana",
    devanagari: "लक्ष्मण",
    role: "The ever-loyal brother",
    about:
      "Rama's younger brother, who leaves home to guard Rama and Sita through fourteen years in the forest.",
    side: "ayodhya",
    painting: paintings.panchayatan,
    focus: { x: 0.8, y: 0.313 },
    zoom: 4.2,
  },
  {
    name: "Bharata",
    devanagari: "भरत",
    role: "Rules in Rama's name",
    about:
      "Kaikeyi's son, who refuses the crown won for him and rules in Rama's name until he returns.",
    side: "ayodhya",
    painting: paintings.ayodhya,
    focus: { x: 0.405, y: 0.205 },
    zoom: 4,
  },
  {
    name: "Dasharatha",
    devanagari: "दशरथ",
    role: "The king, his father",
    about:
      "King of Ayodhya, bound by an old promise to send his beloved son away.",
    side: "ayodhya",
    painting: paintings.kaikeyi,
    focus: { x: 0.664, y: 0.19 },
    zoom: 3.4,
  },
  {
    name: "Kaikeyi",
    devanagari: "कैकेयी",
    role: "The queen who asks for exile",
    about:
      "Dasharatha's favourite queen, who claims two old boons: Bharata as king, and Rama in exile.",
    side: "ayodhya",
    painting: paintings.kaikeyi,
    focus: { x: 0.715, y: 0.69 },
    zoom: 2.8,
  },
  {
    name: "Lava & Kusha",
    devanagari: "लव कुश",
    role: "His twin sons",
    about:
      "Rama and Sita's twin sons, born in Valmiki's hermitage, who sing their father's story to him.",
    side: "ayodhya",
    painting: paintings.uttara,
    focus: { x: 0.56, y: 0.33 },
    zoom: 3.4,
  },

  // Allies: sages, birds, monkeys and bears.
  {
    name: "Hanuman",
    devanagari: "हनुमान",
    role: "The devotee",
    about:
      "Son of the wind and minister to Sugriva, who leaps the ocean to find Sita.",
    side: "allies",
    painting: paintings.panchayatan,
    focus: { x: 0.186, y: 0.438 },
    zoom: 4,
  },
  {
    name: "Sugriva",
    devanagari: "सुग्रीव",
    role: "The monkey king",
    about:
      "A vanara prince driven out by his brother Vali, who becomes Rama's ally and king of Kishkindha.",
    side: "allies",
    painting: paintings.sugriva,
    focus: { x: 0.44, y: 0.44 },
    zoom: 2.4,
  },
  {
    name: "Jambavan",
    devanagari: "जाम्बवान्",
    role: "The wise bear king",
    about:
      "The aged king of the bears, whose counsel guides the army and sends Hanuman across the sea.",
    side: "allies",
    painting: paintings.vibhishana,
    focus: { x: 0.797, y: 0.2 },
    zoom: 3.6,
  },
  {
    name: "Jatayu",
    devanagari: "जटायु",
    role: "The brave vulture",
    about:
      "King of the vultures and an old friend of Dasharatha, who dies fighting to save Sita.",
    side: "allies",
    painting: paintings.aranya,
    focus: { x: 0.575, y: 0.215 },
    zoom: 4,
  },
  {
    name: "Vishwamitra",
    devanagari: "विश्वामित्र",
    role: "The teacher",
    about:
      "A king who became a great sage. He takes young Rama into the forest and gives him divine weapons.",
    side: "allies",
    painting: paintings.bala,
    focus: { x: 0.863, y: 0.396 },
    zoom: 5,
  },
  {
    name: "Valmiki",
    devanagari: "वाल्मीकि",
    role: "The poet",
    about:
      "The sage who composed the Ramayana, and who shelters Sita and her sons.",
    side: "allies",
    painting: paintings.uttara,
    focus: { x: 0.445, y: 0.36 },
    zoom: 4,
  },

  // Lanka.
  {
    name: "Ravana",
    devanagari: "रावण",
    role: "King of Lanka",
    about:
      "The ten-headed king of Lanka, learned and mighty, undone by his desire for Sita.",
    side: "lanka",
    painting: paintings.aranya,
    focus: { x: 0.665, y: 0.245 },
    zoom: 4,
  },
  {
    name: "Shurpanakha",
    devanagari: "शूर्पणखा",
    role: "His sister",
    about:
      "Ravana's sister, whose meeting with Rama and Lakshmana sets the war in motion.",
    side: "lanka",
    painting: paintings.shurpanakha,
    focus: { x: 0.48, y: 0.47 },
    zoom: 3.2,
  },
  {
    name: "Kumbhakarna",
    devanagari: "कुम्भकर्ण",
    role: "The sleeping giant",
    about:
      "Ravana's giant brother, who sleeps for months on end. He tells Ravana he is wrong, then fights for him anyway.",
    side: "lanka",
    painting: paintings.kumbhakarna,
    focus: { x: 0.477, y: 0.285 },
    zoom: 2.8,
  },
  {
    name: "Indrajit",
    devanagari: "इन्द्रजित्",
    role: "Ravana's son",
    about:
      "Ravana's son, named for his victory over Indra, who fights unseen from the clouds.",
    side: "lanka",
    painting: paintings.meghanada,
    focus: { x: 0.426, y: 0.357 },
    zoom: 4,
  },
  {
    name: "Vibhishana",
    devanagari: "विभीषण",
    role: "The brother who joins Rama",
    about:
      "Ravana's younger brother, who urges him to return Sita and, refused, takes refuge with Rama.",
    side: "lanka",
    painting: paintings.vibhishana,
    focus: { x: 0.661, y: 0.232 },
    zoom: 3.6,
  },
];

/** URL slug for a character, e.g. "lava-kusha". */
export const characterSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");

export const getCharacter = (slug: string) =>
  characters.find((c) => characterSlug(c.name) === slug);

/** The three camps, in the order the story meets them. */
export const characterSides: {
  id: CharacterSide;
  title: string;
  devanagari: string;
}[] = [
  { id: "ayodhya", title: "Ayodhya", devanagari: "अयोध्या" },
  { id: "allies", title: "Friends of the forest", devanagari: "वन" },
  { id: "lanka", title: "Lanka", devanagari: "लङ्का" },
];
