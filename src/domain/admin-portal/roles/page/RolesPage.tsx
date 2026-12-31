import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '@/components/ui/PageHeader.tsx';
import Pager from '@/components/ui/Pager.tsx';
import SearchField from '@/components/ui/SearchField.tsx';
import Tabs from '@/components/ui/Tabs.tsx';
import { buttonClass } from '@/components/ui/styles.ts';
import { useApiData } from '@/domain/employee-portal/shared/hooks/useApiData';
import LoadError from '../../leave/components/LoadError';
import DeleteRoleModal from '../components/DeleteRoleModal';
import MemberAccessModal from '../components/MemberAccessModal';
import MemberTable from '../components/MemberTable';
import RoleFormModal from '../components/RoleFormModal';
import RoleList from '../components/RoleList';
import { useMembers } from '../hooks/useMembers';
import { getPermissions, getRoles } from '../service/roleService';
import type { Member, Role } from '../types/role';

type View = 'people' | 'roles';

type OpenModal =
  | { type: 'access'; member: Member }
  | { type: 'edit' | 'delete'; role: Role }
  | { type: 'add' };

const views: { value: View; label: string }[] = [
  { value: 'people', label: 'People' },
  { value: 'roles', label: 'Roles' },
];

function RolesPage() {
  const [view, setView] = useState<View>('people');
  const [modal, setModal] = useState<OpenModal | null>(null);
  const roles = useApiData(getRoles, 'roles', 'Unable to load roles. Please try again.');
  const permissions = useApiData(
    getPermissions,
    'permissions',
    'Unable to load permissions. Please try again.'
  );
  const members = useMembers();

  const closeModal = () => setModal(null);
  const failed = [roles, permissions].find((source) => source.loadError);
  const pagination = members.result?.pagination;

  const handleSaved = (message: string) => {
    toast.success(message);
    closeModal();
    // Each one shows something from the other
    roles.reload();
    members.reload();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles and access"
        description="Choose who can use the admin portal, and what they can do there."
      >
        {view === 'roles' && roles.data && permissions.data && (
          <button
            type="button"
            onClick={() => setModal({ type: 'add' })}
            className={buttonClass('primary')}
          >
            <Plus size={17} aria-hidden="true" />
            Add role
          </button>
        )}
        <Tabs label="Roles and access sections" value={view} options={views} onChange={setView} />
      </PageHeader>

      {failed && <LoadError message={failed.loadError} onRetry={failed.reload} />}

      {view === 'people' && (
        <>
          {members.loadError && (
            <LoadError message={members.loadError} onRetry={members.reload} />
          )}
          {!members.result && !members.loadError && (
            <p role="status" className="text-sm text-muted">Loading people...</p>
          )}
          {members.result && pagination && (
            <div className="panel overflow-hidden">
              <div className="border-b border-line p-4">
                <SearchField
                  value={members.searchText}
                  onChange={members.setSearchText}
                  label="Search people by name or email"
                  placeholder="Search by name or email"
                />
              </div>

              <MemberTable
                members={members.result.data}
                isSearching={members.isSearching}
                onManage={(member) => setModal({ type: 'access', member })}
              />

              <Pager
                summary={`${pagination.total} ${pagination.total === 1 ? 'person' : 'people'}`}
                page={pagination.currentPage}
                totalPages={pagination.totalPages}
                onChange={members.showPage}
              />
            </div>
          )}
        </>
      )}

      {view === 'roles' && roles.data && permissions.data && (
        <RoleList
          roles={roles.data}
          allPermissions={permissions.data}
          onEdit={(role) => setModal({ type: 'edit', role })}
          onDelete={(role) => setModal({ type: 'delete', role })}
        />
      )}

      {modal?.type === 'access' && roles.data && (
        <MemberAccessModal
          member={modal.member}
          roles={roles.data}
          onClose={closeModal}
          onSaved={handleSaved}
        />
      )}
      {(modal?.type === 'add' || modal?.type === 'edit') && permissions.data && (
        <RoleFormModal
          role={modal.type === 'edit' ? modal.role : undefined}
          allPermissions={permissions.data}
          onClose={closeModal}
          onSaved={handleSaved}
        />
      )}
      {modal?.type === 'delete' && (
        <DeleteRoleModal role={modal.role} onClose={closeModal} onDeleted={handleSaved} />
      )}
    </div>
  );
}

export default RolesPage;
