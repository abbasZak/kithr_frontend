const tints = [
  'bg-emerald-100 text-emerald-800',
  'bg-sky-100 text-sky-800',
  'bg-violet-100 text-violet-800',
  'bg-amber-100 text-amber-900',
  'bg-rose-100 text-rose-800',
  'bg-orange-100 text-orange-900',
  'bg-cyan-100 text-cyan-900',
  'bg-fuchsia-100 text-fuchsia-800',
  'bg-lime-100 text-lime-900',
  'bg-slate-200 text-slate-800',
];

/* The same name always gets the same colour, so a role looks alike everywhere. */
export const getTint = (name: string) => {
  let hash = 0;
  for (const character of name) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return tints[hash % tints.length];
};
