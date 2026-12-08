import type { Kanda, KandaSlug } from "@/types/content";
import { paintings } from "./paintings";

/**
 * The seven kandas of the Valmiki Ramayana.
 *
 * Narrative source: Valmiki Ramayana. Summaries are original retellings,
 * not translations. Sarga counts follow the commonly printed Southern
 * recension (e.g. Gita Press); other recensions number them differently.
 * Where later or regional tellings differ, a `traditionNote` says so.
 */
export const kandas: Kanda[] = [
  {
    slug: "bala",
    order: 1,
    name: "Bala Kanda",
    devanagari: "बालकाण्ड",
    meaning: "The Book of Youth",
    epithet: "A poem is born of grief; a prince is born of prayer.",
    intro:
      "The epic opens with its own creation. Valmiki, moved to sorrow by a hunter's arrow, speaks the first verse. In Ayodhya, King Dasharatha's sacrifice brings four sons. The sage Vishwamitra leads young Rama and Lakshmana into the wilderness, and in Mithila, Rama lifts and breaks the great bow of Shiva to win Sita's hand.",
    sargas: 77,
    setting: "Ayodhya · Vishwamitra's hermitage · Mithila",
    painting: paintings.bala,
    shots: [
      { x: 0.5, y: 0.45, zoom: 1, caption: "Mithila. A bow no man can lift." },
      { x: 0.13, y: 0.42, zoom: 2.4, caption: "Young Rama raises the bow of Shiva." },
      { x: 0.36, y: 0.86, zoom: 2.2, caption: "It snaps in two." },
      { x: 0.6, y: 0.3, zoom: 2.2, caption: "King Janaka's court looks on in wonder." },
    ],
    moments: [
      {
        id: "first-verse",
        title: "The First Verse",
        summary:
          "Beside the Tamasa river, Valmiki watches a hunter kill one of a pair of krauncha birds. His grief pours out as a verse in a new metre, the shloka, and Brahma asks him to tell the story of Rama in it.",
      },
      {
        id: "four-princes",
        title: "Four Princes",
        summary:
          "Childless Dasharatha performs the putrakameshti sacrifice. His queens bear four sons: Rama to Kausalya, Bharata to Kaikeyi, and the twins Lakshmana and Shatrughna to Sumitra.",
      },
      {
        id: "with-vishwamitra",
        title: "With Vishwamitra",
        summary:
          "The sage asks for Rama to protect his sacrifice. On the way Rama defeats Tataka, receives divine weapons, and restores Ahalya, who had lived unseen in penance, to her rightful place.",
      },
      {
        id: "the-bow",
        title: "The Bow of Shiva",
        summary:
          "At King Janaka's court in Mithila, no suitor can even lift Shiva's bow. Rama raises it, strings it and breaks it in two. Sita garlands him, and the four brothers are married to four princesses of Mithila.",
      },
    ],
    chapters: [
      { slug: "the-first-verse", title: "The First Verse" },
      { slug: "birth-of-the-princes", title: "Birth of the Princes" },
      { slug: "journey-with-vishwamitra", title: "Journey with Vishwamitra" },
      { slug: "the-bow-at-mithila", title: "The Bow at Mithila" },
    ],
    verse: {
      devanagari:
        "मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः ।\nयत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥",
      transliteration:
        "mā niṣāda pratiṣṭhāṁ tvam agamaḥ śāśvatīḥ samāḥ |\nyat krauñca-mithunād ekam avadhīḥ kāma-mohitam ||",
      translation:
        "O hunter, may you find no rest for endless years, for you struck down one of this pair of krauncha birds, lost in love.",
      citation: "Valmiki Ramayana 1.2.15",
    },
    traditionNote: {
      source: "Later tellings",
      note: "In Valmiki, Ahalya is cursed to live unseen, sustained by air, until Rama's arrival. The image of her turned to stone comes from later works such as the Adhyatma Ramayana and Tulsidas's Ramcharitmanas.",
    },
  },
  {
    slug: "ayodhya",
    order: 2,
    name: "Ayodhya Kanda",
    devanagari: "अयोध्याकाण्ड",
    meaning: "The Book of Ayodhya",
    epithet: "A crown is promised at dusk and refused by dawn.",
    intro:
      "Ayodhya prepares to crown Rama as heir. Stirred by her maid Manthara, Queen Kaikeyi claims two boons Dasharatha once promised her: Bharata as king, and Rama exiled to the forest for fourteen years. Rama accepts without protest. Sita and Lakshmana go with him, and the king dies of grief.",
    sargas: 119,
    setting: "Ayodhya · the Ganga at Shringaverapura · Chitrakuta",
    painting: paintings.ayodhya,
    shots: [
      { x: 0.5, y: 0.5, zoom: 1, caption: "A father's promise. A son's exile." },
      { x: 0.17, y: 0.86, zoom: 2.6, caption: "Rama's sandals on the throne: Bharata rules in their name." },
      { x: 0.46, y: 0.22, zoom: 2.4, caption: "Fourteen years later, the brothers embrace." },
      { x: 0.68, y: 0.35, zoom: 1.6, caption: "Sita and Lakshmana never left his side." },
    ],
    moments: [
      {
        id: "two-boons",
        title: "Two Boons",
        summary:
          "On the eve of the coronation, Kaikeyi holds Dasharatha to his old promise. Bound by his word, the king cannot refuse, and the city's celebration turns to mourning.",
      },
      {
        id: "departure",
        title: "The Departure",
        summary:
          "Rama gives away his wealth and leaves in bark garments. Sita insists her place is at his side; Lakshmana will not be parted from his brother. Guha, chief of the Nishadas, helps them cross the Ganga.",
      },
      {
        id: "dasharatha",
        title: "A King's Grief",
        summary:
          "Haunted by a curse from his youth, when he mistakenly killed a young ascetic, Dasharatha dies calling Rama's name.",
      },
      {
        id: "sandals",
        title: "The Sandals",
        summary:
          "Bharata refuses the throne and finds Rama at Chitrakuta. When Rama will not break his father's word, Bharata carries Rama's sandals back and rules from Nandigrama in their name.",
      },
    ],
    chapters: [
      { slug: "the-coronation-eve", title: "The Coronation Eve" },
      { slug: "kaikeyis-boons", title: "Kaikeyi's Boons" },
      { slug: "into-exile", title: "Into Exile" },
      { slug: "bharata-at-chitrakuta", title: "Bharata at Chitrakuta" },
    ],
    traditionNote: {
      source: "Ramcharitmanas",
      note: "The well-loved scene of the boatman Kevat washing Rama's feet is from Tulsidas's Ramcharitmanas. In Valmiki, the crossing is arranged by Guha, the Nishada chief and Rama's friend.",
    },
  },
  {
    slug: "aranya",
    order: 3,
    name: "Aranya Kanda",
    devanagari: "अरण्यकाण्ड",
    meaning: "The Book of the Forest",
    epithet: "A golden deer, a cry in the woods, an empty hermitage.",
    intro:
      "Deep in the Dandaka forest, the exiles live among sages and protect them from rakshasas. Shurpanakha, Ravana's sister, is spurned and disfigured, and her brother plots revenge. The rakshasa Maricha, disguised as a golden deer, lures Rama away, and Ravana carries Sita off to Lanka.",
    sargas: 75,
    setting: "Dandaka forest · Panchavati on the Godavari",
    painting: paintings.aranya,
    shots: [
      { x: 0.6, y: 0.45, zoom: 1, caption: "The forest. Ravana strikes." },
      { x: 0.88, y: 0.4, zoom: 2.6, caption: "Sita is carried away through the sky." },
      { x: 0.54, y: 0.22, zoom: 2.6, caption: "Old Jatayu flies to save her." },
      { x: 0.25, y: 0.72, zoom: 2, caption: "Ravana cuts him down." },
    ],
    moments: [
      {
        id: "panchavati",
        title: "Panchavati",
        summary:
          "On the advice of the sage Agastya, the three settle at Panchavati beside the Godavari, where Lakshmana builds a hut of leaves.",
      },
      {
        id: "golden-deer",
        title: "The Golden Deer",
        summary:
          "Sita longs for a shimmering deer. Rama pursues it and finally shoots it. Dying, Maricha cries out in Rama's voice, and Sita urges Lakshmana to go to his aid.",
      },
      {
        id: "abduction",
        title: "The Abduction",
        summary:
          "Ravana comes disguised as a wandering ascetic and seizes Sita. The aged vulture Jatayu fights him in the sky and falls, mortally wounded.",
      },
      {
        id: "shabari",
        title: "Shabari's Devotion",
        summary:
          "Searching for Sita, the brothers meet the ascetic Shabari, who has waited years to receive Rama. She points them toward Sugriva at Rishyamuka.",
      },
    ],
    chapters: [
      { slug: "panchavati", title: "Panchavati" },
      { slug: "shurpanakha", title: "Shurpanakha" },
      { slug: "the-golden-deer", title: "The Golden Deer" },
      { slug: "jatayu", title: "Jatayu" },
    ],
    traditionNote: {
      source: "Popular tradition",
      note: "The Lakshmana Rekha, a protective line drawn around the hut, is not in Valmiki's text; it comes from later retellings. Likewise, Shabari tasting each berry before offering it is a later devotional addition.",
    },
  },
  {
    slug: "kishkindha",
    order: 4,
    name: "Kishkindha Kanda",
    devanagari: "किष्किन्धाकाण्ड",
    meaning: "The Book of Kishkindha",
    epithet: "Friendship sworn before fire; a monsoon of waiting.",
    intro:
      "In the rocky kingdom of the vanaras, Rama meets Hanuman, minister to the exiled Sugriva. Rama and Sugriva swear friendship before a sacred fire. Rama kills Vali, restoring Sugriva to the throne, and when the rains end, vanara search parties set out in every direction to find Sita.",
    sargas: 67,
    setting: "Pampa lake · Rishyamuka · Kishkindha",
    painting: paintings.kishkindha,
    shots: [
      { x: 0.5, y: 0.5, zoom: 1, caption: "Lake Pampa. Two exiles search for Sita." },
      { x: 0.38, y: 0.58, zoom: 2.6, caption: "Rama and Lakshmana, alone and grieving." },
      { x: 0.85, y: 0.22, zoom: 2.8, caption: "Watching from the hills: the vanaras." },
      { x: 0.5, y: 0.5, zoom: 1.15, caption: "Here they find friends, and an army." },
    ],
    moments: [
      {
        id: "hanuman-meets-rama",
        title: "Hanuman Meets Rama",
        summary:
          "Sent by Sugriva in the guise of a mendicant, Hanuman speaks with such grace that Rama remarks on his learning. It is the beginning of a devotion that defines the epic.",
      },
      {
        id: "alliance",
        title: "The Alliance",
        summary:
          "Rama and Sugriva bind their friendship before a fire. Sugriva shows the ornaments Sita dropped as she was carried through the sky.",
      },
      {
        id: "vali",
        title: "The Fall of Vali",
        summary:
          "As Sugriva duels his brother Vali, Rama shoots Vali from behind a tree. The dying king questions the act, and Rama answers him with the duties of a king.",
      },
      {
        id: "search",
        title: "The Search Begins",
        summary:
          "Search parties scour the four directions. In the south, the vulture Sampati, Jatayu's brother, tells them Sita is held in Lanka, across the ocean.",
      },
    ],
    chapters: [
      { slug: "at-pampa", title: "At Pampa" },
      { slug: "friendship-before-fire", title: "Friendship Before Fire" },
      { slug: "vali-and-sugriva", title: "Vali and Sugriva" },
      { slug: "the-southern-search", title: "The Southern Search" },
    ],
    traditionNote: {
      source: "Interpretation",
      note: "The killing of Vali from concealment has been debated for centuries. Valmiki records Vali's objection and Rama's answer in full, and commentators across traditions read the episode differently.",
    },
  },
  {
    slug: "sundara",
    order: 5,
    name: "Sundara Kanda",
    devanagari: "सुन्दरकाण्ड",
    meaning: "The Beautiful Book",
    epithet: "One leap across the ocean; one ring of recognition.",
    intro:
      "Hanuman leaps across the ocean to Lanka. Searching its golden city by night, he finds Sita in the Ashoka grove, steadfast among her guards. He gives her Rama's ring, receives her jewel in return, and lets Lanka burn before carrying her message home.",
    sargas: 68,
    setting: "The southern ocean · Lanka · the Ashoka grove",
    painting: paintings.sundara,
    shots: [
      { x: 0.5, y: 0.5, zoom: 1, caption: "Lanka. Hanuman leaps the ocean to find her." },
      { x: 0.42, y: 0.3, zoom: 2, caption: "Ravana's guards watch her day and night." },
      { x: 0.76, y: 0.3, zoom: 2.6, caption: "Sita waits for Rama, unbroken." },
      { x: 0.5, y: 0.55, zoom: 1.2, caption: "Hanuman gives her Rama's ring: help is coming." },
    ],
    moments: [
      {
        id: "the-leap",
        title: "The Leap",
        summary:
          "From Mount Mahendra, Hanuman springs into the sky. Over the sea he passes three tests: the mountain Mainaka rising to offer rest, the serpent-mother Surasa, and the shadow-seizing Simhika.",
      },
      {
        id: "ashoka-grove",
        title: "The Ashoka Grove",
        summary:
          "After searching palace after palace, Hanuman finds Sita beneath a shimshapa tree, refusing Ravana's threats and promises alike.",
      },
      {
        id: "the-ring",
        title: "The Ring",
        summary:
          "Hanuman sings Rama's story softly to win Sita's trust, then gives her Rama's signet ring. She sends back her chudamani, the jewel from her hair.",
      },
      {
        id: "lanka-burns",
        title: "Lanka Burns",
        summary:
          "Captured, Hanuman has his tail set alight on Ravana's orders. He breaks free and leaps from roof to roof, setting the city ablaze, yet Sita is unharmed.",
      },
    ],
    chapters: [
      { slug: "the-great-leap", title: "The Great Leap" },
      { slug: "the-city-of-gold", title: "The City of Gold" },
      { slug: "sita-in-the-ashoka-grove", title: "Sita in the Ashoka Grove" },
      { slug: "the-burning-of-lanka", title: "The Burning of Lanka" },
    ],
    traditionNote: {
      source: "Devotional practice",
      note: "The Sundara Kanda is often recited on its own as a devotional text. Its name is explained in different ways, among them the beauty of Hanuman, of Sita, and of the story itself.",
    },
  },
  {
    slug: "yuddha",
    order: 6,
    name: "Yuddha Kanda",
    devanagari: "युद्धकाण्ड",
    meaning: "The Book of War",
    epithet: "A bridge of stone; a war for righteousness.",
    intro:
      "Vibhishana leaves his brother Ravana and seeks refuge with Rama, who accepts him. The vanaras build a bridge of stones across the sea under Nala's direction. A long war follows, with Kumbhakarna and Indrajit among the fallen, until Rama meets Ravana in single combat. Ravana is slain, and Rama returns to Ayodhya to be crowned at last.",
    sargas: 128,
    setting: "The ocean shore · the Setu · Lanka",
    painting: paintings.yuddha,
    shots: [
      { x: 0.5, y: 0.5, zoom: 1, caption: "A bridge across the sea. A war for Lanka." },
      { x: 0.14, y: 0.22, zoom: 3, caption: "Rama and Lakshmana lead the vanaras." },
      { x: 0.42, y: 0.2, zoom: 3, caption: "Ten-headed Ravana rides into battle." },
      { x: 0.3, y: 0.55, zoom: 2.2, caption: "Good prevails. Ravana falls." },
    ],
    moments: [
      {
        id: "refuge",
        title: "Vibhishana's Refuge",
        summary:
          "Spurned for counselling peace, Vibhishana crosses to Rama's camp. Despite the doubts of his allies, Rama grants him refuge.",
      },
      {
        id: "setu",
        title: "The Setu",
        summary:
          "The Ocean god advises Rama, and the vanara architect Nala leads the army in building a bridge of rocks and trees across to Lanka.",
      },
      {
        id: "sanjeevani",
        title: "The Mountain of Herbs",
        summary:
          "When the brothers lie gravely wounded in battle, Hanuman flies to the Himalayas and, unable to tell the healing herbs apart, brings back the whole mountain peak.",
      },
      {
        id: "ravana-falls",
        title: "Ravana Falls",
        summary:
          "Rama and Ravana fight across many days. Rama at last strikes Ravana down with the weapon of Brahma, and Vibhishana is crowned king of Lanka.",
      },
    ],
    chapters: [
      { slug: "vibhishanas-refuge", title: "Vibhishana's Refuge" },
      { slug: "building-the-setu", title: "Building the Setu" },
      { slug: "the-war-for-lanka", title: "The War for Lanka" },
      { slug: "the-return-to-ayodhya", title: "The Return to Ayodhya" },
    ],
    traditionNote: {
      source: "Naming",
      note: "This book is also called the Lanka Kanda, the name Tulsidas uses in the Ramcharitmanas. The Kamba Ramayanam in Tamil and other regional tellings treat several battle episodes in their own way.",
    },
  },
  {
    slug: "uttara",
    order: 7,
    name: "Uttara Kanda",
    devanagari: "उत्तरकाण्ड",
    meaning: "The Final Book",
    epithet: "A kingdom of lamps, and the hardest choices of a king.",
    intro:
      "Rama rules Ayodhya. The sage Agastya recounts the origins of Ravana and of Hanuman. Troubled by public doubt, Rama sends Sita away, and she gives birth to Lava and Kusha in Valmiki's hermitage. The twins sing the Ramayana at Rama's court. Sita calls upon the Earth, her mother, and returns to her. In time, Rama departs into the Sarayu river.",
    sargas: 111,
    setting: "Ayodhya · Valmiki's hermitage · the Sarayu",
    painting: paintings.uttara,
    shots: [
      { x: 0.5, y: 0.5, zoom: 1, caption: "Ayodhya, years later." },
      { x: 0.56, y: 0.34, zoom: 2.6, caption: "Two boys sing Rama's story: they are his sons." },
      { x: 0.22, y: 0.58, zoom: 2.4, caption: "Sita calls on her mother, the Earth." },
      { x: 0.7, y: 0.3, zoom: 2.4, caption: "The ground opens. Rama rises, too late." },
    ],
    moments: [
      {
        id: "rama-rajya",
        title: "Rama's Reign",
        summary:
          "Rama's rule becomes the remembered ideal of just kingship, which tradition calls Rama Rajya.",
      },
      {
        id: "exile-of-sita",
        title: "Sita's Exile",
        summary:
          "Hearing that his people doubt Sita, Rama asks Lakshmana to leave her near Valmiki's hermitage. Valmiki shelters her.",
      },
      {
        id: "lava-kusha",
        title: "Lava and Kusha",
        summary:
          "Raised by Valmiki, Sita's twin sons learn the Ramayana and sing it at Rama's horse sacrifice, where he recognises them as his own.",
      },
      {
        id: "return-to-earth",
        title: "Return to the Earth",
        summary:
          "Asked again to prove her purity, Sita calls upon the Earth. The ground opens, and she returns to her mother.",
      },
    ],
    chapters: [
      { slug: "the-reign-of-rama", title: "The Reign of Rama" },
      { slug: "the-tales-of-agastya", title: "The Tales of Agastya" },
      { slug: "lava-and-kusha", title: "Lava and Kusha" },
      { slug: "the-final-departure", title: "The Final Departure" },
    ],
    traditionNote: {
      source: "Scholarship and the Ramcharitmanas",
      note: "Many scholars regard the Uttara Kanda as a later addition to Valmiki's epic; traditional readers receive it as part of the whole. The Ramcharitmanas's Uttar Kand does not narrate Sita's exile at all.",
    },
  },
];

export function getKanda(slug: string): Kanda | undefined {
  return kandas.find((k) => k.slug === slug);
}

export function getAdjacentKandas(slug: KandaSlug): {
  previous: Kanda | undefined;
  next: Kanda | undefined;
} {
  const index = kandas.findIndex((k) => k.slug === slug);
  return { previous: kandas[index - 1], next: kandas[index + 1] };
}
