import { Pencil, Trash2, UsersRound } from 'lucide-react';
import { buttonClass, iconButtonClass } from '@/components/ui/styles.ts';
import { getTint } from '@/components/ui/tint.ts';
import type { Role } from '../types/role';
import { describeAccess, type PermissionArea } from '../utils/permissionAreas';

interface RoleCardProps {
  role: Role;
  areas: PermissionArea[];
  onEdit: () => void;
  onDelete: () => void;
}

function RoleCard({ role, areas, onEdit, onDelete }: RoleCardProps) {
  return (
    <li className="panel flex flex-col p-5 transition hover:border-leaf/40">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-semibold ${getTint(role.name)}`}
        >
          {role.name.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="break-words text-lg font-semibold leading-snug text-ink">{role.name}</h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
            <UsersRound size={15} aria-hidden="true" />
            {role.memberCount} {role.memberCount === 1 ? 'person' : 'people'}
          </p>
        </div>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${role.name}`}
          className={`${iconButtonClass} -mr-1.5 -mt-1 hover:bg-red-50 hover:text-red-700`}
        >
          <Trash2 size={17} />
        </button>
      </div>

      <p className="mt-4 break-words text-sm leading-6 text-body">
        {role.permissions.length === 0
          ? 'Doesn’t give any access yet. Edit it to choose what it allows.'
          : role.description ?? 'No description'}
      </p>

      {/* One dot per permission, filled in when the role has it. Phones only have room for the text */}
      <ul className="mb-5 mt-4 space-y-2.5 border-t border-line pt-4">
        {areas.map((area) => {
          const access = describeAccess(area, role.permissions);
          const Icon = area.icon;

          return (
            <li key={area.label} className="flex items-center gap-2.5 text-sm">
              <Icon
                size={16}
                aria-hidden="true"
                className={`shrink-0 ${access === 'No access' ? 'text-slate-400' : 'text-leaf'}`}
              />
              <span
                className={`min-w-0 flex-1 truncate ${access === 'No access' ? 'text-muted' : 'font-medium text-ink'}`}
              >
                {area.label}
              </span>
              <span aria-hidden="true" className="hidden gap-1 sm:flex">
                {area.permissions.map(({ name, description }) => (
                  <span
                    key={name}
                    title={description}
                    className={`h-2.5 w-2.5 rounded-[3px] ${role.permissions.includes(name) ? 'bg-leaf' : 'bg-ink/12'}`}
                  />
                ))}
              </span>
              <span className="w-20 shrink-0 text-right text-xs text-muted">{access}</span>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${role.name}`}
        className={`${buttonClass('secondary')} mt-auto w-full`}
      >
        <Pencil size={15} aria-hidden="true" />
        Edit role
      </button>
    </li>
  );
}

export default RoleCard;
