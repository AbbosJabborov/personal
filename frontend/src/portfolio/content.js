// Everything written on the site lives here.
//
// To add a clip: put the video and two stills in public/media (a 1280x720 poster
// and a 288x162 thumb), then set `clip`, `image` and `thumb` on the game.
// For a vertical game, use a 720x1280 clip and poster and add `tall: true`.
// Games without a picture still work; they show as text.
// NOW is the project on the home page. GAMES are listed on About me.

export const LINKS = {
  email: "abbosjabborov12@gmail.com",
  github: "https://github.com/AbbosJabborov",
  linkedin: "https://linkedin.com/in/abbos-jabborov-328a53220",
  itch: "https://claive.itch.io",
  steam: "https://steamcommunity.com/id/clevercap",
  cv: "/Abbos_Jabborov_CV.pdf",
};

export const NOW = {
  title: "Piñata Depot",
  line: "Smash piñatas, scoop up the candy, stock the shop.",
  clip: "/media/pinata-depot.mp4",
  image: "/media/pinata-depot.jpg",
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
    id: "rogue-drift",
    title: "Rogue Drift",
    kind: "One-thumb car survivor for mobile, prototype",
    built: ["You only steer: dodge, and the cars chasing you wreck each other", "Endless map, different every run", "Four cars that each drive differently"],
    clip: "/media/rogue-drift.mp4",
    image: "/media/rogue-drift.jpg",
    thumb: "/media/rogue-drift-thumb.jpg",
    tall: true,
  },
  {
    id: "inkrunner",
    title: "InkRunner",
    kind: "Platformer and shooter, HunJam 2026",
    built: ["All code, with art by Csaba Czmarkó", "One key swaps side-on platforming for first-person shooting", "No text on screen"],
    clip: "/media/inkrunner.mp4",
    image: "/media/inkrunner.jpg",
    thumb: "/media/inkrunner-thumb.jpg",
    link: { to: "https://claive.itch.io/inkrunner", label: "Play in browser" },
  },
  {
    id: "uncut-strings",
    title: "Uncut Strings",
    kind: "Puzzle adventure about a circus puppet",
    built: ["Cut your strings one by one to escape", "A physics puppet that hangs from real strings", "Feet and hands placed with inverse kinematics"],
    clip: "/media/uncut-strings.mp4",
    image: "/media/uncut-strings.jpg",
    thumb: "/media/uncut-strings-thumb.jpg",
    link: { to: "https://claive.itch.io/uncutstrings", label: "Play in browser" },
  },
  {
    id: "dont-touch-my-dacha",
    title: "Don't Touch My Dacha",
    kind: "Simulator, ITIC Games",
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
  },
];

export const JOBS = [
  ["HexForge", "UI/UX designer, contract", "Oct 2025 – Jan 2026"],
  ["Tonto Studio", "Co-founder and developer", "Jun 2025 – 2026"],
  ["ITIC Games", "Unity developer", "Nov 2024 – Aug 2025"],
  ["Óbuda University", "Computer science engineering", "Studying now"],
];

export const AWARDS = [
  ["Best Game Design", "GameFest 2026, solo"],
  ["2nd place", "GameFest 2025, team of five"],
  ["2nd place", "National AI Hackathon"],
];

export const TOOLS = [
  ["Gameplay", "Unity, C#, Cinemachine, DOTween"],
  ["Visuals", "Shader Graph, HLSL, URP"],
  ["Code", "VContainer, UniTask, FishNet, Git"],
  ["Art", "Photoshop, Blender basics"],
];
