import type { ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';

const ATTENDANCE = [
  { label: 'Present', count: 42, width: '87.5%', color: 'bg-[#0F9D6B]' },
  { label: 'Absent', count: 6, width: '12.5%', color: 'bg-red-500' },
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
    <Check size={20} strokeWidth={3} className="mx-auto text-[#0B8A5C]" aria-label="Yes" />
  ) : (
    <Minus size={20} className="mx-auto text-slate-400" aria-label="No" />
  );

interface FeatureProps {
  title: string;
  text: string;
  children: ReactNode;
  flip?: boolean;
}

const Feature = ({ title, text, children, flip }: FeatureProps) => (
  <div className="grid items-center gap-8 border-t border-slate-200 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
    <div className={flip ? 'lg:order-2' : ''}>
      <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h3>
      <p className="mt-4 max-w-md leading-7 text-slate-600">{text}</p>
    </div>
    <div className="min-w-0">{children}</div>
  </div>
);

const FeaturesSection = () => (
  <section id="features" className="scroll-mt-16 bg-white">
    <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:pt-24">
      <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
        The everyday HR work, without the spreadsheets
      </h2>
      <p className="mb-12 mt-4 text-sm text-slate-500">Names and figures below are samples.</p>

      <Feature
        title="See today’s attendance at a glance"
        text="The dashboard counts who is present, who is absent and who has checked out, then lists every employee with their status for the day."
      >
        <div className="space-y-6">
          {ATTENDANCE.map(({ label, count, width, color }) => (
            <div key={label}>
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">{label}</span>
                <span className="text-3xl font-extrabold tabular-nums">{count}</span>
              </div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${color}`} style={{ width }} />
              </div>
            </div>
          ))}
        </div>
      </Feature>

      <Feature
        flip
        title="Give every department a clear owner"
        text="Create departments, choose a manager from your own employees, and see how many people are in each one."
      >
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th scope="col" className="pb-3 font-medium">Department</th>
              <th scope="col" className="pb-3 font-medium">Manager</th>
              <th scope="col" className="pb-3 text-right font-medium">People</th>
            </tr>
          </thead>
          <tbody>
            {DEPARTMENTS.map(({ name, manager, people }) => (
              <tr key={name} className="border-t border-slate-200">
                <td className="py-4 font-bold">{name}</td>
                <td className="py-4 text-slate-600">{manager}</td>
                <td className="py-4 text-right text-lg font-extrabold tabular-nums">{people}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Feature>

      <Feature
        title="Show people only what they need"
        text="Admins and HR work in the admin portal. Employees sign in to a separate portal and can’t open the admin side."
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
                <th scope="row" className="py-4 text-left font-bold">{area}</th>
                <td><Allowed yes={admin} /></td>
                <td><Allowed yes={hr} /></td>
                <td><Allowed yes={employee} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Feature>
    </div>
  </section>
);

export default FeaturesSection;
