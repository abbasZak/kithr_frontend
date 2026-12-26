import Modal from '../../employees/components/Modal';
import type { Attendance } from '../types/AttendanceType.ts';
import { formatTime } from '../utils/attendanceFormat.ts';

interface AttendanceViewModalProps {
  record: Attendance;
  onClose: () => void;
}

function AttendanceViewModal({ record, onClose }: AttendanceViewModalProps) {
  const details = [
    { label: 'Department', value: record.department_name ?? 'Not assigned' },
    { label: 'Status', value: record.status },
    { label: 'Check in', value: formatTime(record.check_in) },
    { label: 'Check out', value: formatTime(record.check_out) },
  ];

  return (
    <Modal title={record.employee_name} onClose={onClose}>
      <dl className="space-y-4">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-[#64748B]">{label}</dt>
            <dd className="mt-0.5 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}

export default AttendanceViewModal;
