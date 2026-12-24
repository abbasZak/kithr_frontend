/* Illustration of the admin dashboard, using made-up people. */
const STATS = [
  { label: 'Employees', value: 48 },
  { label: 'Departments', value: 6 },
  { label: 'Present today', value: 42 },
  { label: 'Absent today', value: 6 },
];

const ROWS = [
  { name: 'Amina Yusuf', team: 'Finance', time: '8:02 AM', status: 'Checked in' },
  { name: 'Daniel Okoro', team: 'Engineering', time: '8:15 AM', status: 'Checked in' },
  { name: 'Grace Bello', team: 'Operations', time: '7:48 AM', status: 'Checked out' },
  { name: 'Musa Ibrahim', team: 'Sales', time: '–', status: 'Not checked in' },
];

const STATUS_STYLE: Record<string, string> = {
  'Checked in': 'bg-[#E7F6EF] text-[#08664A]',
  'Checked out': 'bg-[#EEF1F6] text-[#1E2A3F]',
  'Not checked in': 'bg-red-50 text-red-700',
};

const DashboardPreview = () => (
  <figure>
    <div className="rounded-2xl bg-white p-4 text-[#1E2A3F] shadow-2xl shadow-black/40 sm:p-6">
      <p className="text-lg font-extrabold tracking-tight">Dashboard</p>

      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-slate-200 py-4 sm:grid-cols-4">
        {STATS.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[0.8125rem] text-slate-500">{label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-sm font-bold">Attendance today</p>
      <ul className="mt-1 divide-y divide-slate-100">
        {ROWS.map(({ name, team, time, status }) => (
          <li key={name} className="flex items-center justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{name}</p>
              <p className="text-[0.8125rem] text-slate-500">{team}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span className="hidden text-[0.8125rem] tabular-nums text-slate-500 sm:inline">{time}</span>
              <span
                className={`w-28 rounded-full py-1 text-center text-[0.8125rem] font-semibold ${STATUS_STYLE[status]}`}
              >
                {status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <figcaption className="mt-3 text-[0.8125rem] text-slate-300">
      Illustration with sample data
    </figcaption>
  </figure>
);

export default DashboardPreview;
