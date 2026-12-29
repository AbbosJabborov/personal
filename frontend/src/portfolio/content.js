// Everything written on the site lives here.
//
// To add a clip: put the video and two stills in public/media (a 1280x720 poster
// and a 288x162 thumb), then set `clip`, `image` and `thumb` on the game.
// Games without a picture still work; they show as text.
// NOW is the project on the home page. GAMES are listed on About me.

export const LINKS = {
  email: "abbosjabborov12@gmail.com",
  github: "https://github.com/AbbosJabborov",
  linkedin: "https://linkedin.com/in/abbos-jabborov-328a53220",
  itch: "https://claive.itch.io",
  cv: "/Abbos_Jabborov_CV.pdf",
};

export const NOW = {
  title: "Piñata Depot",
  line: "Smash piñatas, scoop up the candy, stock the shop.",
  clip: "/media/pinata-depot.mp4",
  image: "/media/pinata-depot.jpg",
  link: { to: "https://github.com/AbbosJabborov/pinata", label: "Source code" },
};

export const GAMES = [
  {
    id: "desire-lines",
    title: "Desire Lines",
    kind: "Taxi driving game for PC, on hold",
    built: ["All code and level design, with artist friends on art", "Driving, and maps generated fresh for each run", "Over 1,000 Steam wishlists"],
    image: "/media/desire-lines.jpg",
    thumb: "/media/desire-lines-thumb.jpg",
    link: { to: "https://store.steampowered.com/app/4464920/Desire_Lines/", label: "Steam page" },
  },
  {
    id: "inkrunner",
    title: "InkRunner",
    kind: "Platformer and shooter, HunJam 2026",
    built: ["All code, with art by Csaba Czmarkó", "One key swaps side-on platforming for first-person shooting", "No text, no HUD"],
    image: "/media/inkrunner.jpg",
    thumb: "/media/inkrunner-thumb.jpg",
    link: { to: "https://claive.itch.io/inkrunner", label: "Play in browser" },
  },
  {
    id: "dont-touch-my-dacha",
    title: "Don't Touch My Dacha",
    kind: "Simulator, TryVox Studio",
    built: ["Interaction and movement, in a team of eight"],
    image: "/media/dacha.jpg",
    thumb: "/media/dacha-thumb.jpg",
    link: { to: "https://www.youtube.com/watch?v=DQwP8Y9a5Uc", label: "Watch the trailer" },
  },
  {
    id: "my-beloved-cafe",
    title: "My Beloved Café!",
    kind: "Cozy tycoon for Android",
    built: ["Toon shading and outlines in Shader Graph", "Free furniture placement", "Balance tested by a simulated player", "Claude Code as a pair programmer"],
    link: { to: "https://claive.itch.io/cat-cafe-tycoon", label: "Play in browser" },
  },
  {
    id: "arena-shooter",
    title: "Arena Shooter",
    kind: "Multiplayer prototype",
    built: ["Server-authoritative networking in FishNet", "Lag compensation"],
    link: { to: "https://github.com/AbbosJabborov/networking", label: "Source code" },
  },
];

export const JOBS = [
  ["HexForge", "UI/UX designer, contract", "Oct 2025 – Jan 2026"],
  ["Tonto Studio", "Co-founder and developer", "Jun 2025 – 2026"],
  ["TryVox Studio", "Gameplay engineer", "Jun – Aug 2025"],
  ["ITIC Games", "Unity developer", "Dec 2024 – Jun 2025"],
  ["Óbuda University", "Computer science engineering", "Studying now"],
];

export const AWARDS = [
  ["Best Game Design", "GameFest 2026, solo"],
  ["2nd place", "GameFest 2025, team of five"],
  ["2nd place", "National AI Hackathon"],
];

export const TOOLS = [
  "Unity and C#",
  "Shader Graph and HLSL",
  "DOTween, Cinemachine",
  "VContainer, UniTask, FishNet",
  "Blender basics, Photoshop",
];
