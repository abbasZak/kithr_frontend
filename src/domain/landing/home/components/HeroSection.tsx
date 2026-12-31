import type { CSSProperties } from 'react';
import PrimaryCta from './PrimaryCta';
import WorkdayScene from './WorkdayScene';

/* Faint hour lines, like the ones behind a timeline */
const hourLines: CSSProperties = {
  backgroundImage: 'linear-gradient(to right, rgb(255 255 255 / 0.07) 1px, transparent 1px)',
  backgroundSize: 'calc(100% / 11) 100%',
  maskImage: 'linear-gradient(to bottom, transparent, black 60%, transparent)',
};

const HeroSection = () => (
  <section className="relative overflow-hidden bg-ink text-white">
    <div aria-hidden="true" className="absolute inset-0" style={hourLines} />

    <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 lg:pb-24 lg:pt-24">
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
        <h1 className="animate-rise text-[2.6rem] font-bold leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
          Know who’s on your team and who’s in today
        </h1>
        <div className="animate-rise" style={{ '--i': 2 } as CSSProperties}>
          <p className="text-lg leading-8 text-slate-300">
            KithHR gives your organization one place for employee records, attendance and leave.
          </p>
          <div className="mt-7">
            <PrimaryCta />
          </div>
        </div>
      </div>

      <div className="animate-rise mt-14 lg:mt-20" style={{ '--i': 4 } as CSSProperties}>
        <WorkdayScene />
      </div>
    </div>
  </section>
);

export default HeroSection;
