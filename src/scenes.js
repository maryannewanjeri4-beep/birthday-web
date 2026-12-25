
const BASE = import.meta.env.BASE_URL;
const PHOTOS = `${BASE}photos`;
const VIDEOS = `${BASE}videos`;
const MUSIC = `${BASE}music`;

// Index 2 (Chapter III: "Becoming Mum") is where black-and-white fades into colour
export const COLOUR_START_INDEX = 2;

export const finalMessage = {
  heading: "To the woman who built it all",
  body: "Thank you for every laugh, every moment, and every sacrifice you have ever made for us. HAPPY BIRTHDAY AND WE LOVE YOU",
  song: `${MUSIC}/chapter-4.mp3`,
  startAt: 46,
};

export const scenes = [
  {
    era: "CHAPTER I",
    identifier: `${PHOTOS}/photo-16.jpeg`,
    title: "Small girl | Big dreams",
    song: `${MUSIC}/chapter-3.mp3`,
    startAt: 5,
    note: "Young, ambitious, and figuring out the world.",
    items: [
      `${PHOTOS}/photo-16.jpeg`,
      `${PHOTOS}/photo-12.jpeg`,
    ],
  },
  {
    era: "CHAPTER II",
    identifier: `${PHOTOS}/photo-14.jpeg`,
    title: "The Gown | Hard Work Paid Off",
    note: "Every late night turned into a proud milestone.",
    song: `${MUSIC}/chapter-3.mp3`,
    startAt: 5,
    items: [
      `${PHOTOS}/photo-15.jpeg`,
      `${PHOTOS}/photo-14.jpeg`,
    ],
  },
  {
    era: "CHAPTER III",
    identifier: `${PHOTOS}/photo-18.jpeg`,
    title: "Becoming Mum | Everything Turned to Colour",
    note: "The chapter where our world truly began.",
    song: `${MUSIC}/chapter-3.mp3`, // Bill Withers
    startAt: 5,
    items: [
      `${PHOTOS}/photo-17.jpeg`,
      `${PHOTOS}/photo-11.jpeg`,
      `${PHOTOS}/photo-5.jpeg`,
       `${PHOTOS}/photo-21.jpeg`,
        `${PHOTOS}/photo-22.jpeg`,

    ],
  },
  {
    era: "CHAPTER IV",
    identifier: `${PHOTOS}/photo-20.jpeg`,
    title: "Today | The Heart of Us All",
    note: "Still shining, still inspiring us every single day.",
     song: `${MUSIC}/chapter-4.mp3`, // Marie Dahlstrøm
     startAt: 5,
    items: [
      `${PHOTOS}/photo-1.jpeg`,
      `${PHOTOS}/photo-2.jpeg`,
      `${PHOTOS}/photo-3.jpeg`,
      `${PHOTOS}/photo-4.jpeg`,
      `${PHOTOS}/photo-6.jpeg`,
      `${PHOTOS}/photo-7.jpeg`,
      `${PHOTOS}/photo-8.jpeg`,
      `${PHOTOS}/photo-9.jpeg`,
      `${PHOTOS}/photo-10.jpeg`,
      `${PHOTOS}/photo-13.jpeg`,
      `${PHOTOS}/photo-18.jpeg`,
      `${PHOTOS}/photo-19.jpeg`,
      `${PHOTOS}/photo-20.jpeg`,
    ],
  },
];
