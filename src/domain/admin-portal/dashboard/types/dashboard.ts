export interface DashboardStatResponse {
    total_employees: number, 
    total_departments: number,
    total_checkIns: number,
    total_checkOut: number,
    total_absent_today: number,
    present_today: number,
    late_today: number
}

export interface RecentActivities {
    id: number;
    user_id: number;
    user_name: string;
    action: string;
    description: string;
    entity_type: string;
    entity_id: number;
    created_at: string;
}

export interface RecentActivitiesResponse {
    activities: RecentActivities[];
}
