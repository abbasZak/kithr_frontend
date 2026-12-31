import { ChevronDown } from 'lucide-react';

const QUESTIONS = [
  {
    question: 'Who should create the organization?',
    answer:
      'Whoever will manage KithHR for your team. The person who signs up becomes the organization’s admin.',
  },
  {
    question: 'Can other organizations see our employees?',
    answer:
      'No. Employees, departments, attendance and roles are only available to people signed in to your organization.',
  },
  {
    question: 'Can we use the same department names as another organization?',
    answer: 'Yes. Department names only need to be unique within your own organization.',
  },
  {
    question: 'What do employees see when they sign in?',
    answer: 'They go to the employee portal. The admin dashboard is limited to admins and HR.',
  },
];

const QuestionsSection = () => (
  <section id="questions" className="scroll-mt-16 bg-white">
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20 lg:py-24">
      <h2 className="text-3xl font-bold sm:text-5xl">Common questions</h2>
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="faq group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold focus-visible:outline-2 focus-visible:outline-[#0F9D6B] [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                size={20}
                className="shrink-0 text-slate-500 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-xl pb-6 leading-7 text-slate-600">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default QuestionsSection;
