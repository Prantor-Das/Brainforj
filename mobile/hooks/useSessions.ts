import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost, apiDelete } from '../services/api';
import { Session, ApiResponse } from '../types';

export function useSessionsList() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: () => apiGet<ApiResponse<Session[]>>('/sessions'),
    select: (res) => res.data,
  });
}

export function useSession(id: string) {
  return useQuery({
    queryKey: ['sessions', id],
    queryFn: () => apiGet<ApiResponse<Session>>(`/sessions/${id}`),
    select: (res) => res.data,
    enabled: !!id,
  });
}

export function useCreateSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Session>) => apiPost<ApiResponse<Session>>('/sessions', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}

export function useDeleteSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiDelete<ApiResponse<void>>(`/sessions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}
