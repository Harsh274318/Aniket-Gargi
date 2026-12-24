/* ===================== EDIT YOUR DETAILS HERE ===================== */
const groomImg =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797770115/6c8a5e0e-1ec4-46ba-bf72-7137bfea49d5.jpg";
const brideImg =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797771994/7e189126-d108-4361-8baa-c439871e56bf.jpg";
const groomFather = `https://res.cloudinary.com/df0nrs9wa/image/upload/v1797771973/af745ede-d2f1-4625-8b92-9091f5d9d0c8.jpg`;
const groomMother = `https://res.cloudinary.com/df0nrs9wa/image/upload/v1797771979/af4a35a1-d1be-450b-85dd-2585ec3bbce6.jpg`;
const brideFather = `https://res.cloudinary.com/df0nrs9wa/image/upload/v1797772000/082bca29-506b-4424-8558-5c98aa53860e.jpg`;
const brideMother = `https://res.cloudinary.com/df0nrs9wa/image/upload/v1797772002/3de5233d-d9da-4b4b-8780-2c351e7bf3e9.jpg`;
const g1 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797819654/ab8287fe-e6b2-45a5-88e0-18b1465fba18.jpg";
const g2 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835290/6.jpg";
const g3 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835291/1.jpg";
const g4 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835288/3.jpg";
const g5 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797842348/10.0.jpg";
const g6 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835288/4.jpg";
const g7 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835288/2.jpg";
const g8 =
  "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797835713/9.0.jpg";

export const C = {
  groom: "Aniket",
  bride: "Gargi",
  groomFull: "Aniket Gupta",
  brideFull: "Gargi Gupta",
  groomParents: "Mr. Vimal Kumar Gupta & Mrs. Rajni Gupta",
  brideParents: "Mr. Dharmendra Gupta & Mrs. Rakhi Gupta",
  groomFamily: [
    {
      name: "Vimal Kumar Gupta",
      role: "Father of the Groom",
      photo: groomFather,
    },
    { name: "Rajni Gupta", role: "Mother of the Groom", photo: groomMother },
  ],
  brideFamily: [
    {
      name: "Dharmendra Gupta",
      role: "Father of the Bride",
      photo: brideFather,
    },
    { name: "Rakhi Gupta", role: "Mother of the Bride", photo: brideMother },
  ],
  date: "2027-02-02T16:00:00+05:30",
  whats: "+91 9891979338",
  phone: "+91 8527846739", // used for the Call + WhatsApp buttons: replace with your real number
  quote: "Do dil ek jaan, ab shuru hoga naya safar.",
  hashtag: "#GargiकामिलAn",
  groomAbout: "",
  groomIG: "",
  brideAbout: "",
  brideIG: "",
  groomPhoto: groomImg,
  bridePhoto: brideImg,

  events: [
    {
      n: "Haldi",
      img: "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797777496/haldi.png",
      d: "2027-02-01T10:00:00+05:30",
      loc: "At Our Residence",
    },
    {
      n: "Mehendi",
      img: "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797778382/mehndi.png",
      d: "2027-02-01T18:00:00+05:30",
      loc: "At Our Residence",
    },
    {
      n: "Wedding",
      img: "https://res.cloudinary.com/df0nrs9wa/image/upload/v1797778741/wedding2.png",
      d: "2027-02-02T00:00:00+05:30",
      loc: "Vrindavan Greens",
      sched: [
        ["Ghurchari", "4:00 PM"],
        ["Departure of Barat", "6:00 PM"],
        ["Dinner", "7:00 PM"],
      ],
    },
  ],

  venues: [
    {
      n: "Vrindavan Greens",
      a: "Wedding",
      q: "Vrindavan Greens",
      u: "https://share.google/BDX4xHIOcSrpVwP8o",
      imgs: [g6],
    },
  ],

  /* gallery photos + captions (swap the files in src/assets/img to use your own photos) */
  gallery: [
    { src: g1, caption: "The Royal Couple" },
    { src: g2, caption: "Memories for Love💕" },
    { src: g3, caption: "Forever in Frames" },
    { src: g4, caption: "Love & Heritage" },
    { src: g5, caption: "Love legacy and jaipur" },
    { src: g6, caption: "A Love Story in Pink Hues" },
    { src: g7, caption: "Royal Tale of Love" },
    { src: g8, caption: "Memories for Life" },
  ],

  /* sample wishes that always show below the guests' real wishes (delete the ones you don't want) */
  seedWishes: [
    {
      n: "Anjali Mehta · Friend",
      m: "So happy for you both! Wishing you a lifetime of love and laughter.",
    },
    {
      n: "Vikram Singh · Cousin",
      m: "Finally! Can't wait to dance at your sangeet, bhai.",
    },
    {
      n: "The Kapoor Family",
      m: "May your journey together be as beautiful as your love story.",
    },
    {
      n: "Aarav & Family",
      m: "May your love grow stronger with every sunrise. Congratulations!",
    },
    { n: "Nani", m: "Khush raho, aabaad raho — blessings always." },
    {
      n: "Kavya",
      m: "So happy for you both! Can't wait to dance at the Sangeet 💃",
    },
  ],
};
/* ================================================================== */
export const DEV = {
  name: 'Harsh Vardhan Pal',
  role: 'Full Stack (MERN) Developer',
  phone: '+91 8851613668',
  email: 'hp77335@gmail.com',
  whatsapp: '918851613668',   // country code ke saath, bina + ke
// site: 'https://yourportfolio.com',   // nahi hai to hata dijiye
};
export const nm = `${C.groom} & ${C.bride}`;
