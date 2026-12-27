/**
 * GPU-composited 60fps/120fps smooth-scrolling live website showcase reel.
 * Uses pure translate3d on a single composited layer — zero video-decode jank,
 * zero dropped frames, razor-sharp pixels, and instant start.
 */
export default function LiveSiteReel({ frames = [], alt = '', paused = false, duration = 18 }) {
  if (!frames || frames.length === 0) return null;

  const count = frames.length;
  // Translate from 0% down to the last frame (-(count - 1) / count * 100%) and smoothly back
  const endTranslatePct = -((count - 1) / count) * 100;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#05080f] select-none">
      <div
        className="live-site-reel-track flex flex-col w-full will-change-transform"
        style={{
          '--reel-end': `${endTranslatePct}%`,
          '--reel-duration': `${duration}s`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {frames.map((src, idx) => (
          <div key={src} className="w-full aspect-[4/3] shrink-0 overflow-hidden bg-[#05080f]">
            <img
              src={src}
              alt={idx === 0 ? alt : `${alt} screen ${idx + 1}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover object-top block pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
