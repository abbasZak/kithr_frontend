const STEPS = [
  {
    title: 'Add your organization',
    text: 'Enter its name, industry, country, email address and size.',
    height: 'lg:pt-32',
  },
  {
    title: 'Create your admin account',
    text: 'Add your name, email and password. You become the organization’s first admin.',
    height: 'lg:pt-16',
  },
  {
    title: 'Set up your departments',
    text: 'You go straight to your dashboard, ready to add the first one.',
    height: 'lg:pt-0',
  },
];

const GettingStartedSection = () => (
  <section id="start" className="scroll-mt-16 bg-[#F4F6F9]">
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Set up in three steps</h2>

      {/* Steps climb like the bars in the logo */}
      <ol className="mt-10 grid gap-5 lg:mt-0 lg:grid-cols-3 lg:items-end">
        {STEPS.map(({ title, text, height }, index) => {
          const last = index === STEPS.length - 1;
          return (
            <li key={title} className={`lg:h-80 ${height}`}>
              <div
                className={`flex h-full flex-col rounded-2xl p-6 text-white sm:p-8 ${
                  last ? 'bg-[#0A7550]' : 'bg-[#1E2A3F]'
                }`}
              >
                <h3 className="text-xl font-extrabold tracking-tight">
                  {index + 1}. {title}
                </h3>
                <p className="mt-3 leading-7 text-white/85">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default GettingStartedSection;
