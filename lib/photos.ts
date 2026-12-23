// Stock photos (Unsplash licence, free for commercial use, no credit required).
// They are models, so never caption or describe them as PAL's Academy students or
// tutors. next/image resizes them and serves them from our own domain.
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export const photos = {
  studentWriting: {
    src: u("1759984782106-4b56d0aa05b8"),
    alt: "A student wearing headphones takes notes beside a laptop"
  },
  studentOnCall: {
    src: u("1758874384722-ab97b4c9af89"),
    alt: "A student wearing headphones talks to someone on a laptop"
  },
  deskFromBehind: {
    src: u("1759984782024-ff13fd2b97b7"),
    alt: "A student writes in a notebook with a laptop open"
  },
  tutorOnCall: {
    src: u("1758598307034-e42c1fa33441"),
    alt: "A woman wearing a headset smiles at her laptop during a video call"
  }
} as const;
