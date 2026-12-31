import type { CSSProperties, ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';

const PRESENT = 38;
const LATE = 4;
const TEAM = 48;

const LEAVE = [
  { name: 'Annual leave', used: 8, total: 21 },
  { name: 'Sick leave', used: 2, total: 10 },
  { name: 'Study leave', used: 5, total: 5 },
];

const DEPARTMENTS = [
  { name: 'Engineering', manager: 'Daniel Okoro', people: 18 },
  { name: 'Operations', manager: 'Grace Bello', people: 14 },
  { name: 'Finance', manager: 'Amina Yusuf', people: 7 },
];

const ACCESS = [
  { area: 'Admin dashboard', admin: true, hr: true, employee: false },
  { area: 'Employee records', admin: true, hr: true, employee: false },
  { area: 'Employee portal', admin: false, hr: false, employee: true },
];

const Allowed = ({ yes }: { yes: boolean }) =>
  yes ? (
    <Check size={20} strokeWidth={3} className="mx-auto text-leaf" aria-label="Yes" />
  ) : (
    <Minus size={20} className="mx-auto text-slate-400" aria-label="No" />
  );

interface FeatureProps {
  title: string;
  text: string;
  className: string;
  textClass?: string;
  children: ReactNode;
}

const Feature = ({ title, text, className, textClass = 'text-slate-600', children }: FeatureProps) => (
  <div className={`scroll-rise flex min-w-0 flex-col justify-between gap-10 rounded-3xl p-6 sm:p-9 ${className}`}>
    <div>
      <h3 className="text-2xl font-semibold leading-tight text-balance">{title}</h3>
      <p className={`mt-3 max-w-md leading-7 ${textClass}`}>{text}</p>
    </div>
    <div className="min-w-0">{children}</div>
  </div>
);

const getCellColor = (index: number) => {
  if (index < PRESENT) return 'bg-mint';
  return index < PRESENT + LATE ? 'bg-amber-300' : 'bg-white/15';
};

const FeaturesSection = () => (
  <section id="features" className="scroll-mt-16 bg-white">
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-28">
      <h2 className="max-w-3xl text-3xl font-bold leading-tight text-balance sm:text-5xl">
        The everyday HR work, without the spreadsheets
      </h2>
      <p className="mb-12 mt-4 text-sm text-slate-500">Names and figures below are samples.</p>

      <div className="grid gap-5 lg:grid-cols-12">
        <Feature
          title="See today’s attendance at a glance"
          text="Every square is a person. The dashboard fills in as they check in, and shows who came late."
          className="bg-ink text-white lg:col-span-7"
          textClass="text-slate-300"
        >
          <div aria-hidden="true" className="grid grid-cols-12 gap-1.5 sm:gap-2">
            {Array.from({ length: TEAM }, (_, index) => (
              <span key={index} className={`aspect-square rounded-[22%] ${getCellColor(index)}`} />
            ))}
          </div>
          <p className="mt-6 text-slate-300">
            <span className="mr-2 font-display text-4xl font-semibold text-white">
              {PRESENT + LATE}
            </span>
            of {TEAM} in, {LATE} late
          </p>
        </Feature>

        <Feature
          title="Leave that keeps its own count"
          text="People see what they have left before they ask. Requests over the balance are stopped."
          className="bg-[#E3F6EE] lg:col-span-5"
          textClass="text-[#33524A]"
        >
          <ul className="space-y-6">
            {LEAVE.map(({ name, used, total }) => (
              <li key={name}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-semibold">{name}</span>
                  <span className="tabular-nums text-[#33524A]">{total - used} days left</span>
                </div>
                <div aria-hidden="true" className="mt-2 h-3 overflow-hidden rounded-full bg-white">
                  <div
                    className="scroll-grow h-full rounded-full bg-leaf"
                    style={{ width: `${(used / total) * 100}%` } as CSSProperties}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Feature>

        <Feature
          title="Give every department a clear owner"
          text="Choose a manager from your own employees and see how many people are in each team."
          className="bg-[#F1F4F8] lg:col-span-5"
        >
          <ul>
            {DEPARTMENTS.map(({ name, manager, people }) => (
              <li
                key={name}
                className="flex items-center justify-between gap-4 border-t border-slate-300/70 py-3.5"
              >
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-slate-600">{manager}</p>
                </div>
                <p className="font-display text-2xl font-semibold">{people}</p>
              </li>
            ))}
          </ul>
        </Feature>

        <Feature
          title="Show people only what they need"
          text="Admins and HR work in the admin portal. Employees get their own, for check-ins and leave."
          className="border border-slate-200 lg:col-span-7"
        >
          <table className="w-full text-sm">
            <thead className="text-slate-500">
              <tr>
                <th scope="col" className="pb-3 text-left font-medium">Access to</th>
                <th scope="col" className="pb-3 font-medium">Admin</th>
                <th scope="col" className="pb-3 font-medium">HR</th>
                <th scope="col" className="pb-3 font-medium">Employee</th>
              </tr>
            </thead>
            <tbody>
              {ACCESS.map(({ area, admin, hr, employee }) => (
                <tr key={area} className="border-t border-slate-200">
                  <th scope="row" className="py-4 text-left font-semibold">{area}</th>
                  <td><Allowed yes={admin} /></td>
                  <td><Allowed yes={hr} /></td>
                  <td><Allowed yes={employee} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Feature>
      </div>
    </div>
  </section>
);

export default FeaturesSection;
