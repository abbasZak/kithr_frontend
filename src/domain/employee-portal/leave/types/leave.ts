export interface LeaveBalance {
  leave_type_id: number;
  leave_type_name: string;
  is_active: boolean;
  year: number;
  /* null means the leave type has no limit */
  allocated_days: number | null;
  used_days: number;
  remaining_days: number | null;
}

export interface LeaveRequestInput {
  leave_type_id: number;
  start_date: string;
  end_date: string;
  reason: string;
}
