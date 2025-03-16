import type { AppType } from '@nimec/hono-api';
import { hc } from 'hono/client';

// TODO: Use environment variable
const rpcClient = hc<AppType>('http://localhost:9999/');

export default rpcClient;
