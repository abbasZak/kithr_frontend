import { getInitials } from '@/domain/admin-portal/leave/utils/leaveFormat.ts';
import { getTint } from './tint.ts';

function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${getTint(name)}`}
    >
      {getInitials(name)}
    </span>
  );
}

export default Avatar;
