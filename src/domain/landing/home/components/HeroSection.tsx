import DashboardPreview from './DashboardPreview';
import PrimaryCta from './PrimaryCta';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#141D2E] text-white">
    {/* The logo's rising bars, scaled up as the backdrop */}
    <div
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] items-end justify-end gap-6 pr-6 lg:flex"
      aria-hidden="true"
    >
      <div className="h-[38%] w-1/4 rounded-t-3xl bg-[#1E2A3F]" />
      <div className="h-[64%] w-1/4 rounded-t-3xl bg-[#26354F]" />
      <div className="h-[90%] w-1/4 rounded-t-3xl bg-[#0F9D6B]" />
    </div>

    <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:py-24">
      <div>
        <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-balance sm:text-5xl">
          Know who’s on your team and who’s in today
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
          KithHR gives your organization one place for employee records,
          departments and daily attendance.
        </p>
        <div className="mt-9">
          <PrimaryCta />
        </div>
      </div>
      <DashboardPreview />
    </div>
  </section>
);

export default HeroSection;
