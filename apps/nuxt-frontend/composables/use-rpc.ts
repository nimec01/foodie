import type { AppType } from '@nimec/hono-api';
import { hc } from 'hono/client';

export const useRPC = () => {
  const config = useRuntimeConfig();

  return hc<AppType>(config.public.apiUrl);
};
