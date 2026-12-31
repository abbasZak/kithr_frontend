const variants = {
  primary: 'bg-leaf text-white hover:bg-leaf-dark',
  secondary: 'border border-line bg-white text-ink hover:border-leaf/40 hover:bg-canvas',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

export const buttonClass = (variant: keyof typeof variants) =>
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm ' +
  'font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  `focus-visible:outline-leaf disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`;

export const iconButtonClass =
  'rounded-lg p-2 text-muted transition hover:bg-mist hover:text-ink ' +
  'focus-visible:outline-2 focus-visible:outline-leaf';

export const labelClass = 'mb-2 block text-sm font-semibold text-ink';

export const inputClass =
  'w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition ' +
  'placeholder:text-muted focus:border-leaf focus:ring-3 focus:ring-mint/25';
