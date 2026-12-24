const ORGANIZATIONS = [
  { name: 'Your organization', items: ['Your employees', 'Your departments', 'Your attendance'] },
  { name: 'Another organization', items: ['Their employees', 'Their departments', 'Their attendance'] },
];

const SecuritySection = () => (
  <section id="security" className="scroll-mt-16 bg-[#0A7550] text-white">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-24">
      <div>
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
          Your people data stays in your organization
        </h2>
        <p className="mt-5 leading-7 text-white/90">
          KithHR is built for many organizations, and each one only sees its own records.
          Every request is checked against the organization of the person signed in.
        </p>
      </div>

      <div className="grid grid-cols-2 divide-x-2 divide-dashed divide-white/50">
        {ORGANIZATIONS.map(({ name, items }, index) => (
          <div key={name} className={index === 0 ? 'pr-4 sm:pr-8' : 'pl-4 sm:pl-8'}>
            <p className="font-bold">{name}</p>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li
                  key={item}
                  className={`rounded-xl px-3 py-4 text-sm font-semibold sm:px-5 sm:text-base ${
                    index === 0 ? 'bg-white text-[#1E2A3F]' : 'bg-[#075C3E] text-white'
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SecuritySection;
