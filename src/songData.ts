export type Song = {
  number: number;
  slug: string;
  title: string;
  date: string;
  planets: string[];
  planetText?: string;
  house?: number;
  constellation?: string;
  color?: string;
  caption?: string;
  credit?: string;
  embed: string;
  bandlab: string;
};

// Tags are Jade's own. Leave a field out when she has not assigned it.
// Dec 30, 2026: at her request, the five color-only songs got the planet traditionally matched to that color.
export const songs: Song[] = [
  {
    "number": 1,
    "slug": "self-control-raw-cover",
    "title": "self control raw cover",
    "date": "January 21, 2024",
    "planets": [
      "Sun"
    ],
    "credit": "Original song: “Self Control” by Frank Ocean",
    "embed": "bcb84a7f-96b8-ee11-b660-000d3a428b97",
    "bandlab": "https://www.bandlab.com/songs/b3b84a7f-96b8-ee11-b660-000d3a428b97"
  },
  {
    "number": 2,
    "slug": "golden-trees",
    "title": "golden trees",
    "date": "February 21, 2024",
    "planets": [
      "Sun"
    ],
    "house": 4,
    "caption": "Messing around with a free background track called \"Golden Trees\". Freestyled all vocals and didn't rerecord anything.",
    "credit": "Backing track: “Golden Trees” (free background track)",
    "embed": "ad1c540f-1ed1-ee11-85f9-6045bd2e11f9",
    "bandlab": "https://www.bandlab.com/songs/ac33fbe5-50c3-ee11-85f9-000d3a90bcc3"
  },
  {
    "number": 3,
    "slug": "pretty-girl",
    "title": "Pretty girl",
    "date": "March 3, 2024",
    "planets": [
      "Neptune"
    ],
    "house": 4,
    "caption": "My mom’s Tesla takes a long time to charge",
    "embed": "b8bffff0-ddd9-ee11-85f9-6045bd2e11f9",
    "bandlab": "https://www.bandlab.com/songs/80f8dd40-d6d9-ee11-85f9-6045bd2e11f9"
  },
  {
    "number": 4,
    "slug": "higher-beyond-the-clouds",
    "title": "Higher, beyond the clouds ☁️",
    "date": "March 4, 2024",
    "planets": [
      "Uranus"
    ],
    "planetText": "Uranus, maybe Saturn",
    "house": 6,
    "constellation": "Pisces",
    "caption": "You ever stare at the clouds like 0.0",
    "embed": "4933fad7-73da-ee11-85f9-6045bd2e11f9",
    "bandlab": "https://www.bandlab.com/songs/ab71f772-6cda-ee11-85f9-6045bd2e11f9"
  },
  {
    "number": 5,
    "slug": "haunting-my-garden",
    "title": "Haunting my Garden",
    "date": "March 11, 2024",
    "planets": [],
    "house": 5,
    "caption": "You get back on your feet eventually",
    "embed": "5f54478e-30e0-ee11-85fb-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/4454331c-30e0-ee11-85fb-000d3a425266"
  },
  {
    "number": 6,
    "slug": "no-hesitation",
    "title": "No hesitation",
    "date": "March 21, 2024",
    "planets": [
      "Moon"
    ],
    "embed": "739a43a3-dbe7-ee11-85fb-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/709a43a3-dbe7-ee11-85fb-000d3a425266"
  },
  {
    "number": 7,
    "slug": "adore-you",
    "title": "Adore you",
    "date": "March 23, 2024",
    "planets": [
      "Saturn"
    ],
    "house": 7,
    "caption": "Gosh you make me blush",
    "embed": "f5ad4bef-7be9-ee11-85fb-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/ef8855fb-71e9-ee11-85fb-000d3a425266"
  },
  {
    "number": 8,
    "slug": "we-all-human-we-make-mistales",
    "title": "We all human, we make mistales",
    "date": "March 24, 2024",
    "planets": [
      "Neptune"
    ],
    "caption": "La paume de ma main",
    "embed": "92ac61b6-6cea-ee11-85fb-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/43d09b1d-5bea-ee11-85fb-000d3a425266"
  },
  {
    "number": 9,
    "slug": "keep-it-straight-no-bisexuals",
    "title": "Keep it straight, no bisexuals",
    "date": "March 26, 2024",
    "planets": [],
    "house": 11,
    "caption": "all i do is yap, i don't rap",
    "embed": "ca25e8b1-dceb-ee11-85fb-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/a5c142b8-c8eb-ee11-85fb-000d3a425266"
  },
  {
    "number": 10,
    "slug": "i-think-youre",
    "title": "I think you're",
    "date": "March 27, 2024",
    "planets": [],
    "house": 12,
    "caption": "It’s ok, ur just a lil fruity that’s all :D",
    "embed": "65ef12da-b9ec-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/0560afe0-b0ec-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 11,
    "slug": "lets-talk-about-it",
    "title": "Let's talk about it",
    "date": "March 30, 2024",
    "planets": [
      "Venus"
    ],
    "caption": "We LOVE yappin",
    "embed": "1575034e-85ee-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/6f27ec47-85ee-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 12,
    "slug": "do-you-see-now",
    "title": "Do you see now?",
    "date": "March 31, 2024",
    "planets": ["Venus"],
    "color": "Green",
    "embed": "e8444033-b0ef-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/e6444033-b0ef-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 13,
    "slug": "go-to-bed",
    "title": "Go to bed",
    "date": "April 2, 2024",
    "planets": ["Moon"],
    "color": "Blue",
    "embed": "ebcb1b58-57f1-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/eacb1b58-57f1-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 14,
    "slug": "lifetime",
    "title": "Lifetime",
    "date": "April 5, 2024",
    "planets": ["Jupiter"],
    "color": "Purple",
    "caption": "My mommy said I needed to sing like a princess if I wanted princess treatment",
    "embed": "12816291-2ef3-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/1c4325d0-2df3-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 15,
    "slug": "gold-light",
    "title": "Gold light",
    "date": "April 6, 2024",
    "planets": ["Sun"],
    "color": "Orange",
    "caption": "First time incorporating Phrygian scales",
    "embed": "75c71819-5ef4-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/bbcfb59c-28f3-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 16,
    "slug": "take-me-home",
    "title": "Take me home",
    "date": "April 10, 2024",
    "planets": ["Mars"],
    "color": "Red",
    "caption": "Improvised version of a country beat",
    "embed": "f964bbb4-0df7-ee11-aaf0-000d3aa5105b",
    "bandlab": "https://www.bandlab.com/songs/f864bbb4-0df7-ee11-aaf0-000d3aa5105b"
  },
  {
    "number": 17,
    "slug": "ill-make-it-someway",
    "title": "Ill make it someway",
    "date": "May 8, 2024",
    "planets": [
      "Mercury"
    ],
    "caption": "Interestingly enough, this isn’t about you",
    "embed": "2c7ce837-b10d-ef11-96f5-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/2b7ce837-b10d-ef11-96f5-000d3a425266"
  },
  {
    "number": 18,
    "slug": "pinegrove-x-hikari-oasis",
    "title": "Pinegrove X Hikari - Oasis",
    "date": "May 8, 2024",
    "planets": [
      "Venus"
    ],
    "color": "Green",
    "caption": "My momma was munchin in the back and I love Pinegrove’s song “Need 2”. Wrote this poem at Coachella, enjoy.",
    "credit": "Original song: “Need 2” by Pinegrove",
    "embed": "d8c759bc-8a0d-ef11-96f5-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/df4320b4-0d0b-ef11-96f5-000d3a425266"
  },
  {
    "number": 19,
    "slug": "lucky-jade-interlude",
    "title": "Lucky Jade Interlude",
    "date": "May 22, 2024",
    "planets": [
      "Jupiter"
    ],
    "color": "Red",
    "caption": "Exam Procrastination",
    "embed": "a3a03469-8018-ef11-96f5-000d3a425266",
    "bandlab": "https://www.bandlab.com/songs/a2a03469-8018-ef11-96f5-000d3a425266"
  },
  {
    "number": 20,
    "slug": "frequency",
    "title": "frequency",
    "date": "June 13, 2024",
    "planets": [
      "Mars"
    ],
    "color": "Blue",
    "caption": "Simple study of how different hz can heal you. It might sound funny, adjust as needed",
    "embed": "308fba65-9e29-ef11-86d2-6045bd2cd6bc",
    "bandlab": "https://www.bandlab.com/songs/269fa4db-1629-ef11-86d2-6045bd2cd6bc"
  },
  {
    "number": 21,
    "slug": "ohio-girl",
    "title": "Ohio Girl",
    "date": "July 4, 2024",
    "planets": [],
    "constellation": "Sagittarius",
    "color": "Purple",
    "caption": "Collaborated and written by Sean Kelley (on Spotify) and I, in 2 hours. Truly from the heart",
    "credit": "Written with Sean Kelley",
    "embed": "861dcecc-373a-ef11-86c3-000d3a42581b",
    "bandlab": "https://www.bandlab.com/songs/841dcecc-373a-ef11-86c3-000d3a42581b"
  },
  {
    "number": 22,
    "slug": "shibuya",
    "title": "Shibuya",
    "date": "July 22, 2024",
    "planets": [
      "Saturn"
    ],
    "color": "Green",
    "caption": "I’m bored",
    "embed": "56dddaf9-b048-ef11-86c4-000d3a911448",
    "bandlab": "https://www.bandlab.com/songs/9dec9d1b-a33d-ef11-86c3-000d3a42581b"
  },
  {
    "number": 23,
    "slug": "dream-x-hikari",
    "title": "Dream x Hikari",
    "date": "August 18, 2024",
    "planets": [
      "Mercury"
    ],
    "house": 12,
    "color": "Yellow",
    "caption": "Dream by Salvia Palth (original song) I made some lyrics up in the car",
    "credit": "Original song: “Dream” by Salvia Palth",
    "embed": "ec79b1d3-365d-ef11-991a-6045bd36e0d9",
    "bandlab": "https://www.bandlab.com/songs/eb79b1d3-365d-ef11-991a-6045bd36e0d9"
  },
  {
    "number": 24,
    "slug": "reality",
    "title": "Reality",
    "date": "October 19, 2024",
    "planets": [
      "Saturn"
    ],
    "constellation": "Cancer",
    "color": "Yellow",
    "caption": "Suffering is all it was meant to be; lingering will only catch up to you eventually",
    "embed": "6254af1f-f68d-ef11-8474-6045bd375453",
    "bandlab": "https://www.bandlab.com/songs/c7c02fdb-ef8d-ef11-8474-6045bd375453"
  },
  {
    "number": 25,
    "slug": "remiber",
    "title": "Remiber",
    "date": "June 10, 2025",
    "planets": [
      "Mercury",
      "Neptune"
    ],
    "caption": "Back on my shenanigans ~ happy 1 year bandlab!",
    "embed": "d05c9e62-cf45-f011-8f7d-6045bd381261",
    "bandlab": "https://www.bandlab.com/songs/5565e100-c645-f011-a5f1-6045bd381d19"
  },
  {
    "number": 26,
    "slug": "keep-it-pg-aphrodite",
    "title": "Keep it PG Aphrodite",
    "date": "October 29, 2026",
    "planets": [
      "Jupiter"
    ],
    "color": "Yellow",
    "embed": "214c7534-dc8e-4ecc-bfbf-98db420a8718",
    "bandlab": "https://www.bandlab.com/songs/263ce6e8-bc71-f011-b480-000d3aa44c65"
  },
  {
    "number": 27,
    "slug": "what",
    "title": "What!",
    "date": "2026",
    "planets": [
      "Saturn"
    ],
    "color": "Pink",
    "embed": "d22327a1-6840-47ac-91de-1e61f6212964",
    "bandlab": "https://www.bandlab.com/songs/067c4b56-f9e4-481e-bdf9-9fba7c07cff9"
  }
];
