export interface DashboardStats {
  totalSessions: number;
  solvedProblems: number;
  streak: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  title: string;
  type: 'session' | 'problem';
  status: string;
  timestamp: string;
}
