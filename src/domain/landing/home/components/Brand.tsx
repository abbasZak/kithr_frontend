/* The logo's three rising bars, redrawn so they work on any background. */
const Brand = () => (
  <span className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white">
    <svg viewBox="0 0 22 22" className="h-6 w-6" aria-hidden="true">
      <rect y="11" width="6" height="11" rx="1.6" fill="#8FA0BC" />
      <rect x="8" y="6" width="6" height="16" rx="1.6" fill="#8FA0BC" />
      <rect x="16" width="6" height="22" rx="1.6" fill="#2FD39A" />
    </svg>
    <span>
      Kith<span className="font-medium text-white/75">HR</span>
    </span>
  </span>
);

export default Brand;
