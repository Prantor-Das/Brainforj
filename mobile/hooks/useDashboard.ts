import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../services/api';
import { DashboardStats, Session, ApiResponse } from '../types';
import { APP_CONFIG } from '../config/constants';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => apiGet<ApiResponse<DashboardStats>>('/dashboard'),
    select: (res) => res.data,
  });
}

export function useRecentSessions(limit = APP_CONFIG.PAGINATION.RECENT_SESSIONS_LIMIT) {
  return useQuery({
    queryKey: ['dashboard', 'recent', limit],
    queryFn: () => apiGet<ApiResponse<Session[]>>('/sessions/recent', { limit }),
    select: (res) => res.data,
  });
}
