// Designed placeholder artwork, used until a real screenshot is set as coverImage.
export default function ProjectArt({ variant = 'grid', title }) {
  const shapes = {
    grid: Array.from({ length: 36 }, (_, i) => <rect key={i} x={20 + (i % 6) * 60} y={20 + Math.floor(i / 6) * 40} width="48" height="28" fill={i % 7 === 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1" opacity={i % 7 === 0 ? 1 : 0.35} />),
    rings: [180, 140, 100, 60, 24].map((r, i) => <circle key={r} cx="200" cy="130" r={r} fill={i === 4 ? 'currentColor' : 'none'} stroke="currentColor" opacity={i === 4 ? 1 : 0.2 + i * 0.12} />),
    bars: [60, 110, 80, 150, 100, 190, 130].map((h, i) => <rect key={i} x={30 + i * 50} y={250 - h} width="34" height={h} fill={i === 5 ? 'currentColor' : 'none'} stroke="currentColor" opacity={i === 5 ? 1 : 0.4} />),
    diag: Array.from({ length: 14 }, (_, i) => <line key={i} x1={i * 34 - 60} y1="270" x2={i * 34 + 80} y2="-10" stroke="currentColor" opacity={i === 8 ? 1 : 0.28} strokeWidth={i === 8 ? 3 : 1} />),
  }
  return (
    <svg className="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Abstract artwork for ${title}`}>
      <g fill="none">{shapes[variant] || shapes.grid}</g>
    </svg>
  )
}
