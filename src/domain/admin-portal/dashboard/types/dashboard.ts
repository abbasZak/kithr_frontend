export interface DashboardStatResponse {
    total_employees: number, 
    total_departments: number,
    total_checkIns: number,
    total_checkOut: number,
    total_absent_today: number,
    present_today: number
}

export type AttendanceStatus = 'Not checked in' | 'Checked in' | 'Checked out';

export interface AttendanceRecord {
  employee_id: number;
  name: string;
  email: string;
  check_in: string;
  check_out: string;
  attendance_status: AttendanceStatus;
}

export interface RecentActivities {
    id: number;
    user_id: number;
    action: string;
    description: string;
    entity_type: string;
    entity_id: number;
    created_at: string;
}

export interface RecentActivitiesResponse {
    activities: RecentActivities[];
}

export interface RecentAttendanceResponse {
    message: string;
    attendance: AttendanceRecord[];       
}

