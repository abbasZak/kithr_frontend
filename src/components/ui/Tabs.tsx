interface TabsProps<Value extends string> {
  label: string;
  value: Value;
  options: { value: Value; label: string; count?: number }[];
  onChange: (value: Value) => void;
}

function Tabs<Value extends string>({ label, value, options, onChange }: TabsProps<Value>) {
  return (
    <div role="group" aria-label={label} className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl bg-ink/[0.07] p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-leaf ${
            value === option.value ? 'bg-white text-ink shadow-sm' : 'text-body hover:text-ink'
          }`}
        >
          {option.label}
          {option.count !== undefined && (
            <span className="ml-2 font-medium text-muted">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
