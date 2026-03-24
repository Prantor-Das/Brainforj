export const APP_CONFIG = {
  PAGINATION: {
    DEFAULT_LIMIT: 20,
    RECENT_SESSIONS_LIMIT: 5,
  },
  SUPPORTED_LANGUAGES: ['javascript', 'python', 'java', 'cpp'] as const,
  API_TIMEOUT: 15000,
  CACHE: {
    STALE_TIME: 60_000,
    CACHE_TIME: 300_000,
  },
};
