import type { Translation } from "../translation";
import { aranyaHi } from "./chapters/aranya";
import { ayodhyaHi } from "./chapters/ayodhya";
import { balaHi } from "./chapters/bala";
import { kishkindhaHi } from "./chapters/kishkindha";
import { sundaraHi } from "./chapters/sundara";
import { uttaraHi } from "./chapters/uttara";
import { yuddhaHi } from "./chapters/yuddha";
import { charactersHi, journeyHi, sidesHi, versesHi } from "./characters";
import { kandasHi } from "./kandas";
import { artistsHi, dateHi, paintingsHi } from "./paintings";

/** The Hindi edition: words only, over the English source. */
export const hindi: Translation = {
  paintings: paintingsHi,
  artists: artistsHi,
  kandas: kandasHi,
  characters: charactersHi,
  sides: sidesHi,
  journey: journeyHi,
  chapters: { ...balaHi, ...ayodhyaHi, ...aranyaHi, ...kishkindhaHi, ...sundaraHi, ...yuddhaHi, ...uttaraHi },
  verses: versesHi,
  date: dateHi,
};
