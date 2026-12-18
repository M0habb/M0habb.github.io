// Static tiny tiled SVG noise pattern — avoids live full-viewport feTurbulence repaints.
const NOISE_TILE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E\")";

export function FilmGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-[0.022] forced-colors:hidden"
      style={{
        backgroundImage: NOISE_TILE_URI,
        backgroundRepeat: 'repeat',
        backgroundSize: '120px 120px',
      }}
    />
  );
}
