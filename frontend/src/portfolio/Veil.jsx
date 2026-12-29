// The abstract drawing behind the bottom of every page: one ribbon of fine lines
// that twists and folds over itself. Each line is a slightly shifted copy of its
// neighbour, so the folds appear where the lines bunch up.

const WIDTH = 2600;
const HEIGHT = 520;
const LINES = 64;
const STEP = 20;

function line(t) {
  const points = [];
  for (let x = -STEP; x <= WIDTH + STEP; x += STEP) {
    const drift = 70 * Math.sin(x * 0.0026 + 0.4) + 26 * Math.sin(x * 0.0061 + t * 2.4);
    const twist = (t - 0.5) * 330 * Math.sin(x * 0.0021 + 0.9 + t * 1.1);
    points.push(`${x} ${(352 + drift + twist).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

const VEIL = Array.from({ length: LINES }, (_, i) => {
  const t = i / (LINES - 1);
  return { d: line(t), opacity: (0.14 + 0.5 * t ** 2).toFixed(2) };
});

export default function Veil() {
  return (
    <svg className="veil" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="veil-light" gradientUnits="userSpaceOnUse" x1="500" x2="2100" y1="0" y2="0">
          <stop offset="0" stopColor="#5d6455" />
          <stop offset="0.45" stopColor="#8f8f6c" />
          <stop offset="0.7" stopColor="#dccf86" />
          <stop offset="1" stopColor="#6a6f5b" />
        </linearGradient>
      </defs>
      {VEIL.map(({ d, opacity }) => <path key={d} d={d} opacity={opacity} />)}
    </svg>
  );
}
