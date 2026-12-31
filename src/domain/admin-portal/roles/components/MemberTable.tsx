import { ShieldCheck } from 'lucide-react';
import Avatar from '@/components/ui/Avatar.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
import { getTint } from '@/components/ui/tint.ts';
import type { Member } from '../types/role';

interface MemberTableProps {
  members: Member[];
  isSearching: boolean;
  onManage: (member: Member) => void;
}

const accessLabels = {
  organization_admin: 'Organization admin',
  admin: 'Administrator',
  hr: 'HR',
  employee: null,
};

const chipClass = 'inline-flex items-center gap-1.5 break-words rounded-lg px-2.5 py-1 text-xs font-semibold';

function MemberAccess({ member }: { member: Member }) {
  if (member.accessLevel === null) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-muted">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
        Hasn’t accepted their invitation
      </span>
    );
  }

  const adminLabel = accessLabels[member.accessLevel];

  if (!adminLabel && member.roles.length === 0) {
    return <span className="text-sm text-muted">Employee only</span>;
  }

  return (
    <ul className="flex flex-wrap gap-1.5">
      {adminLabel && (
        <li className={`${chipClass} bg-pine text-white`}>
          <ShieldCheck size={13} aria-hidden="true" className="text-mint" />
          {adminLabel}
        </li>
      )}
      {member.roles.map((role) => (
        <li key={role.id} className={`${chipClass} ${getTint(role.name)}`}>{role.name}</li>
      ))}
    </ul>
  );
}

function MemberTable({ members, isSearching, onManage }: MemberTableProps) {
  if (members.length === 0) {
    return (
      <p role="status" className="px-5 py-16 text-center text-sm text-muted">
        {isSearching ? 'No one matches your search.' : 'No people yet.'}
      </p>
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-left text-sm text-body">
        <thead>
          <tr className="border-b border-line text-xs font-semibold text-muted">
            <th scope="col" className="px-5 py-3">Person</th>
            <th scope="col" className="px-5 py-3">Department</th>
            <th scope="col" className="px-5 py-3">Access</th>
            <th scope="col" className="px-5 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {members.map((member) => (
            <tr key={`${member.userId}-${member.employeeId}`} className="transition-colors hover:bg-canvas">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{member.name}</p>
                    <p className="mt-0.5 text-xs text-muted">{member.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5">
                {member.departmentName ?? <span className="text-muted">Not assigned</span>}
              </td>
              <td className="px-5 py-3.5"><MemberAccess member={member} /></td>
              <td className="px-5 py-3.5 text-right">
                {member.userId !== null && member.accessLevel !== 'organization_admin' && (
                  <button
                    type="button"
                    onClick={() => onManage(member)}
                    aria-label={`Change access for ${member.name}`}
                    className={buttonClass('secondary')}
                  >
                    Change access
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MemberTable;
