import { useQuery, useMutation } from '@tanstack/react-query';
import { apiGet, apiPost } from '../services/api';
import { Problem, ApiResponse, PaginatedResponse } from '../types';

export function useProblemsList(filters?: { difficulty?: string; tag?: string; search?: string }) {
  return useQuery({
    queryKey: ['problems', filters],
    queryFn: () => apiGet<PaginatedResponse<Problem>>('/problems', filters),
  });
}

export function useProblem(id: string) {
  return useQuery({
    queryKey: ['problems', id],
    queryFn: () => apiGet<ApiResponse<Problem>>(`/problems/${id}`),
    select: (res) => res.data,
    enabled: !!id,
  });
}

interface RunCodeArgs {
  problemId: string;
  language: string;
  code: string;
}

interface RunCodeResult {
  stdout: string;
  stderr: string;
  status: string;
  executionTime: number;
}

export function useRunCode() {
  return useMutation({
    mutationFn: ({ problemId, ...data }: RunCodeArgs) =>
      apiPost<ApiResponse<RunCodeResult>>(`/problems/${problemId}/run`, data),
  });
}
