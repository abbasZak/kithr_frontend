export interface DashboardStatResponse {
    total_employees: number, 
    total_departments: number,
    total_checkIns: number,
    total_checkOut: number,
    total_absent_today: number,
    present_today: number
}



export interface Attendance {
    employee_id: number;
    employee_name: string;
    department_name: string;
    check_in: string | null;
    check_out: string | null;
    status: string;
}

export interface AttendanceResponse {
    attendance: Attendance[];
}