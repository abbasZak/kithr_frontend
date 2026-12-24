import Brand from './Brand';
import PrimaryCta from './PrimaryCta';

const YEAR = new Date().getFullYear();

const LandingFooter = () => (
  <footer className="bg-[#141D2E] text-white">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
        <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
          Bring your team’s records into one place
        </h2>
        <PrimaryCta />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8">
        <Brand />
        <p className="text-sm text-slate-400">© {YEAR} KithHR. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default LandingFooter;
