import type { Problem } from './problem.ts';

export interface Session {
  id: string;
  title: string;
  createdAt: string;
  problems: Problem[];
  status: 'active' | 'completed';
}
