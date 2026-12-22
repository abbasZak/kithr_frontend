
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

import DepartmentModal from '../components/DepartmentModal';
import DepartmentStats from '../components/DepartmentStats';
import DepartmentTable from '../components/DepartmentTable';
import type { Department } from '@/config/globalTypes/KithrType';
import { getDepartments } from '../service/departmentService';

function DepartmentPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;

    getDepartments()
      .then((loadedDepartments) => {
        if (active) {
          setDepartments(loadedDepartments);
        }
      })
      .catch(() => {
        if (active) {
          setLoadError('Unable to load departments. Please try again.');
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const totalEmployees = departments.reduce(
    (total, department) => total + department.employees,
    0
  );

  const activeDepartments = departments.filter(
    (department) => department.status === 'Active'
  ).length;

  const inactiveDepartments = departments.filter(
    (department) => department.status === 'Inactive'
  ).length;

  const handleAddDepartment = (newDepartment: Department) => {
    setDepartments((previousDepartments) => [
      ...previousDepartments,
      newDepartment,
    ]);
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">
            Department Management
          </h1>

          <p className="mt-1 text-sm text-[#64748B]">
            Create, view and manage your organization's departments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#142D4E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E416B]"
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      {/* Statistics */}
      <DepartmentStats
        totalDepartments={departments.length}
        totalEmployees={totalEmployees}
        activeDepartments={activeDepartments}
        inactiveDepartments={inactiveDepartments}
      />

      {loadError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </p>
      )}

      {isLoading && (
        <p className="text-sm text-[#64748B]" role="status">
          Loading departments...
        </p>
      )}

      {/* Department Table */}
      {!isLoading && <DepartmentTable departments={departments} />}

      {/* Add Department Modal */}
      {isModalOpen && (
        <DepartmentModal
          onClose={() => setIsModalOpen(false)}
          onAddDepartment={handleAddDepartment}
        />
      )}
    </div>
  );
}

export default DepartmentPage;
