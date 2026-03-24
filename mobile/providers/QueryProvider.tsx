import React, { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useToastContext } from './ToastProvider';
import { APP_CONFIG } from '../config/constants';

export const queryClient = new QueryClient();

export function QueryProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToastContext();

  const client = React.useMemo(() => {
    const newClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: APP_CONFIG.CACHE.STALE_TIME,
          gcTime: APP_CONFIG.CACHE.CACHE_TIME,
          retry: 2,
        },
        mutations: {
          onError: (error: any) => {
            const msg = error?.response?.data?.message || error.message || 'An error occurred';
            showToast(msg, 'error');
          },
        },
      },
      queryCache: new (require('@tanstack/react-query').QueryCache)({
        onError: (error: any) => {
          showToast('Network error: ' + error.message, 'error');
        },
      }),
    });
    return newClient;
  }, [showToast]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
