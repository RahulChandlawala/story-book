import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Sundara Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Sundara Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const sundaraChapters: Chapter[] = [
  {
    kanda: "sundara",
    slug: "the-great-leap",
    title: "The Great Leap",
    summary: "One leap across the ocean, and three trials on the way.",
    cover: at(paintings.surasa, 0.45, 0.45, 1.15),
    cast: ["Hanuman"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.3, 0.4, 1.6),
        text: "On Mount Mahendra, Hanuman grows enormous, crouches, and springs out over the ocean.",
      },
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.2, 0.75, 2.2),
        text: "The mountain Mainaka rises from the waves and offers him rest. Hanuman touches it in thanks and flies on.",
      },
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.7, 0.45, 2),
        text: "Surasa, mother of serpents, blocks his way. No one passes, she says, without entering her mouth.",
      },
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.43, 0.18, 2.8),
        text: "Hanuman grows larger, and she opens wider. Then he shrinks to the size of a thumb.",
      },
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.9, 0.43, 3.2),
        text: "He darts in and out before her jaws can close. Pleased, she blesses him and lets him go.",
      },
      {
        kind: "scene",
        frame: at(paintings.surasa, 0.6, 0.6, 1.4),
        text: "Next the demoness Simhika catches him by his shadow and drags him down. He kills her and flies on.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.3, 0.18, 2),
        text: "At dusk he lands on a hill and looks down on Lanka: towers of gold, ringed by the sea.",
      },
    ],
  },
  {
    kanda: "sundara",
    slug: "the-city-of-gold",
    title: "The City of Gold",
    summary: "A night search through Ravana's city.",
    cover: at(paintings.hanumanBeforeRavana, 0.35, 0.3, 1.2),
    cast: ["Hanuman", "Ravana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.5, 0.5, 1),
        text: "Hanuman shrinks to the size of a cat and slips into the city by moonlight.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.1, 0.3, 2.4),
        text: "Lanka's guardian spirit bars the way. He knocks her down with his left fist, and she lets him pass.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.5, 0.2, 2),
        text: "He searches mansion after mansion, full of music, wine and sleeping women.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.32, 0.42, 2.6),
        text: "He finds Ravana asleep among his queens. For a moment he takes the loveliest, Mandodari, for Sita.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.32, 0.42, 1.6),
        text: "Then he knows better. Sita would never sleep at ease, so far from Rama. He searches on until he almost despairs.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.5, 0.35, 1),
        text: "At last he comes to a walled grove of ashoka trees.",
      },
    ],
  },
  {
    kanda: "sundara",
    slug: "sita-in-the-ashoka-grove",
    title: "Sita in the Ashoka Grove",
    summary: "A captive who will not bend, and a ring from Rama.",
    cover: at(paintings.hanumanFindsSita, 0.55, 0.45, 1.15),
    cast: ["Sita", "Hanuman", "Ravana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.82, 0.13, 2.6),
        text: "Hidden in a tree, Hanuman sees a woman, thin and pale, among fierce guards. It is Sita.",
      },
      {
        kind: "scene",
        frame: at(paintings.sundara, 0.42, 0.3, 2),
        text: "At dawn Ravana comes. He gives her two months to accept him; after that, she will be killed.",
      },
      {
        kind: "scene",
        frame: at(paintings.sundara, 0.76, 0.3, 2.6),
        text: "Sita lays a blade of grass between them, and speaks to that instead of to him. She refuses.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.3, 0.45, 1.7),
        text: "The guards threaten her. One old rakshasi, Trijata, tells them of her dream: Rama victorious, Lanka in ruins.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.82, 0.13, 3.4),
        text: "Softly, from the branches, Hanuman begins to tell Rama's story.",
      },
      {
        kind: "scene",
        frame: at(paintings.sundara, 0.5, 0.55, 1.3),
        text: "He comes down and gives her Rama's ring. She holds it as if she were holding Rama.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.5, 0.57, 2.6),
        text: "He offers to carry her home on his back. She refuses: Rama must come and win her back himself.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanFindsSita, 0.5, 0.57, 3.6),
        text: "She gives him the jewel from her hair to take to Rama.",
      },
    ],
  },
  {
    kanda: "sundara",
    slug: "the-burning-of-lanka",
    title: "The Burning of Lanka",
    summary: "A messenger is set on fire, and the city burns.",
    cover: at(paintings.lankaDahan, 0.5, 0.45, 1.1),
    cast: ["Hanuman", "Indrajit", "Ravana", "Vibhishana", "Rama"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.meghanada, 0.426, 0.357, 3),
        text: "To test Lanka's strength, Hanuman wrecks the grove and routs its guards. Ravana's son Indrajit binds him with a weapon of Brahma.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.32, 0.42, 2.4),
        text: "Hanuman lets himself be taken before Ravana, and warns him: give Sita back, or Lanka will fall.",
      },
      {
        kind: "scene",
        frame: at(paintings.vibhishana, 0.661, 0.232, 3.4),
        text: "Ravana orders him killed. His brother Vibhishana objects: no one may kill a messenger.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.82, 0.68, 2.4),
        text: "Instead they wrap Hanuman's tail in oiled cloth and set it alight.",
      },
      {
        kind: "scene",
        frame: at(paintings.lankaDahan, 0.5, 0.3, 1.8),
        text: "He breaks free and leaps from roof to roof, his tail ablaze.",
      },
      {
        kind: "scene",
        frame: at(paintings.lankaDahan, 0.3, 0.7, 2),
        text: "Lanka burns. Then he fears for Sita, until he learns that the fire has not touched her.",
      },
      {
        kind: "scene",
        frame: at(paintings.honeyGrove, 0.25, 0.4, 1.6),
        text: "He leaps back across the sea. The vanaras celebrate by raiding Sugriva's honey grove.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.186, 0.438, 3.4),
        text: "Hanuman gives Rama the jewel, and his first words are the ones Rama longs to hear: I have seen Sita.",
      },
    ],
  },
];
