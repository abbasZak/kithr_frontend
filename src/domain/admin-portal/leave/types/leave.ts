export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveRequest {
  id: number;
  employee_id: number;
  employee_name: string;
  department_name: string | null;
  leave_type_id: number;
  leave_type_name: string;
  /* Calendar dates as YYYY-MM-DD */
  start_date: string;
  end_date: string;
  total_days: number;
  reason: string | null;
  status: LeaveStatus;
  rejection_reason: string | null;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export type LeaveReviewInput =
  | { status: 'approved' }
  | { status: 'rejected'; rejection_reason: string };

export interface LeaveType {
  id: number;
  name: string;
  description: string | null;
  days_allowed: number | null;
  is_paid: boolean;
  is_active: boolean;
}

export type LeaveTypeInput = Omit<LeaveType, 'id' | 'description' | 'days_allowed'> & {
  description: string;
  days_allowed: number;
};
