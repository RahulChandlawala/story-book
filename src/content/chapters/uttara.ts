import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Uttara Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Uttara Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const uttaraChapters: Chapter[] = [
  {
    kanda: "uttara",
    slug: "the-reign-of-rama",
    title: "The Reign of Rama",
    summary: "A king at last, and a kingdom at peace.",
    cover: at(paintings.rajyabhishek, 0.48, 0.4, 1.15),
    cast: ["Rama", "Sita", "Hanuman"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.5, 0.45, 1),
        text: "Rama rules Ayodhya, with Sita beside him.",
      },
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.33, 0.62, 2.6),
        text: "His allies go home laden with gifts. Hanuman asks for only one thing: to live as long as Rama’s story is told.",
      },
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.38, 0.35, 2.6),
        text: "Sages come to court. Agastya tells the old history of Ravana’s family, and of Hanuman’s childhood.",
      },
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.75, 0.72, 2),
        text: "The poem remembers those years as a time without famine, flood or fear.",
      },
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.53, 0.38, 3.4),
        text: "Sita is expecting a child. When Rama asks what she would like, she says: to visit the hermitages by the Ganga.",
      },
    ],
  },
  {
    kanda: "uttara",
    slug: "sitas-exile",
    title: "Sita’s Exile",
    summary: "What the city whispers, and what a king decides.",
    cover: at(paintings.hermitageNadaun, 0.25, 0.62, 1.4),
    cast: ["Rama", "Sita", "Lakshmana", "Valmiki"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.rajyabhishek, 0.8, 0.55, 2),
        text: "Rama asks a friend what people say about him in the city. Reluctantly, the friend tells him: they question Sita’s years in Ravana’s house.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.493, 0.303, 3.4),
        text: "Rama calls his brothers. A king, he says, cannot let such talk stand. He orders Lakshmana to take Sita to the forest and leave her there.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.8, 0.313, 3.6),
        text: "Lakshmana drives her to the Ganga. She thinks it is the visit she asked for.",
      },
      {
        kind: "scene",
        frame: at(paintings.hermitageNadaun, 0.5, 0.88, 1.6),
        text: "On the far bank, weeping, he tells her the truth.",
      },
      {
        kind: "scene",
        frame: at(paintings.hermitageNadaun, 0.12, 0.65, 2.6),
        text: "Sita sends Rama no curse. Her message is that he should care for his people as he would for his own brothers.",
      },
      {
        kind: "scene",
        frame: at(paintings.hermitageNadaun, 0.25, 0.6, 2.4),
        text: "The sage Valmiki finds her by the river and leads her to his hermitage.",
      },
      {
        kind: "scene",
        frame: at(paintings.hermitageNadaun, 0.8, 0.5, 2.4),
        text: "The women of the hermitage take her in.",
      },
      {
        kind: "note",
        frame: at(paintings.hermitageNadaun, 0.5, 0.5, 1),
        note: {
          source: "Many readings",
          note: "Sita’s exile is one of the most debated parts of the epic. Many scholars think the Uttara Kanda was added to Valmiki’s poem later, and Tulsidas’s Ramcharitmanas leaves this episode out.",
        },
      },
    ],
  },
  {
    kanda: "uttara",
    slug: "lava-and-kusha",
    title: "Lava and Kusha",
    summary: "Twin boys learn a poem, and sing it to their father.",
    cover: at(paintings.sitaLavaKusha, 0.45, 0.5, 1.1),
    cast: ["Lava & Kusha", "Valmiki", "Sita", "Rama"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.sitaInHermitage, 0.5, 0.5, 1),
        text: "In the hermitage, Sita gives birth to twin sons.",
      },
      {
        kind: "scene",
        frame: at(paintings.sitaInHermitage, 0.62, 0.6, 2.4),
        text: "Valmiki blesses them with blades of kusha grass, and names them for it: Kusha and Lava.",
      },
      {
        kind: "scene",
        frame: at(paintings.sitaInHermitage, 0.15, 0.73, 2.6),
        text: "They grow up in the forest with their mother.",
      },
      {
        kind: "scene",
        frame: at(paintings.sitaLavaKusha, 0.45, 0.62, 2.6),
        text: "Valmiki teaches the boys his poem: the whole story of Rama.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.56, 0.33, 2.6),
        text: "Years later, Rama holds a great horse sacrifice, with a golden image of Sita in her place beside him. The twins come and sing the poem before him.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.7, 0.3, 2.4),
        text: "Rama listens day after day, and learns that the singers are his sons.",
      },
      {
        kind: "note",
        frame: at(paintings.sitaLavaKusha, 0.18, 0.6, 2.6),
        note: {
          source: "The horse",
          note: "In many later tellings, among them Bhavabhuti’s play Uttararamacharita, the boys capture Rama’s sacrificial horse and fight his army. Valmiki’s Uttara Kanda has no such battle.",
        },
      },
    ],
  },
  {
    kanda: "uttara",
    slug: "the-final-departure",
    title: "The Final Departure",
    summary: "Sita returns to the Earth, and Rama to the river.",
    cover: at(paintings.ascentOfRama, 0.6, 0.5, 1.15),
    cast: ["Sita", "Valmiki", "Rama", "Lava & Kusha"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.5, 0.5, 1),
        text: "Rama sends for Sita, to swear her innocence before the whole assembly.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.445, 0.36, 3.4),
        text: "Valmiki brings her. He has never told a lie, he says, and Sita is pure.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.22, 0.58, 2.6),
        text: "Sita calls on the Earth, her mother: if she has never thought of anyone but Rama, let the Earth take her back.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.3, 0.6, 1.6),
        text: "The ground opens. The Earth goddess rises on a throne and takes Sita into her arms.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.7, 0.3, 2.4),
        text: "Rama rises from his seat, too late, and grieves.",
      },
      {
        kind: "scene",
        frame: at(paintings.ascentOfRama, 0.5, 0.5, 1),
        text: "Many years later, Time itself comes to Rama as a messenger: his work on earth is done.",
      },
      {
        kind: "scene",
        frame: at(paintings.ascentOfRama, 0.65, 0.55, 2),
        text: "He gives kingdoms to his sons and walks to the river Sarayu. The people of Ayodhya follow him.",
      },
      {
        kind: "scene",
        frame: at(paintings.ascentOfRama, 0.4, 0.75, 1.8),
        text: "He steps into the water, and they go in after him.",
      },
      {
        kind: "scene",
        frame: at(paintings.ascentOfRama, 0.45, 0.22, 1.8),
        text: "Brahma and the gods welcome Rama back as Vishnu, and all who followed him rise to the heavens.",
      },
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.622, 0.5, 3),
        text: "And Valmiki’s poem goes on being sung.",
      },
    ],
  },
];
