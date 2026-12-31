interface CheckOptionProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: () => void;
}

function CheckOption({ label, hint, checked, onChange }: CheckOptionProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white px-3.5 py-3 transition hover:border-leaf/40 has-checked:border-leaf has-checked:bg-mint/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-leaf">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-0.5 h-4 w-4 shrink-0 accent-leaf outline-none"
      />
      <span className="min-w-0">
        <span className="block break-words text-sm font-semibold text-ink">{label}</span>
        {hint && <span className="mt-0.5 block break-words text-sm text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export default CheckOption;
