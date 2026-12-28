export interface Attendance {
    employee_id: number;
    employee_name: string;
    department_name: string | null;
    check_in: string | null;
    check_out: string | null;
    status: string;
}

export interface AttendanceResponse {
    attendance: Attendance[];
}

/* How the employee arrived, whether or not they have left since. */
export type Arrival = 'on-time' | 'late' | 'absent';
