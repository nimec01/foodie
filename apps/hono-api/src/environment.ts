import type { ZodError } from 'zod';
import { config } from '@dotenvx/dotenvx';
import { z } from 'zod';

config({
  quiet: true,
});

const EnvironmentSchema = z
  .object({
    NODE_ENV: z.string().default('development'),
    PORT: z.coerce.number().default(9999),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace'])
      .default('info'),
    DATA_DIRECTORY: z.string().default('./data'),
    DATABASE_URL: z.union([
      z.string().refine(value => value.startsWith('file:')),
      z.url(),
    ]),
    ALLOWED_ORIGINS: z
      .string()
      .optional()
      .transform((value, context) => {
        const values = value?.split(';');

        if (!values) {
          return [];
        }

        const { success, data } = z
          .array(z.url())
          .optional()
          .safeParse(values);

        if (success) {
          return data;
        }
        context.issues.push({
          code: 'custom',
          message: 'Origin must be a valid URL',
          input: value,
        });

        return [];
      }),
    SENTRY_DSN: z.url().optional(),
  })
  .check((context) => {
    if (context.value.NODE_ENV === 'production' && !context.value.SENTRY_DSN) {
      context.issues.push({
        code: 'custom',
        message: 'SENTRY_DSN must be defined in production',
        input: context.value,
      });
    }
  });

export type Environment = z.infer<typeof EnvironmentSchema>;

// eslint-disable-next-line import/no-mutable-exports
let environment: Environment;

try {
  environment = EnvironmentSchema.parse(process.env);
} catch (error: unknown) {
  console.error('❌ Invalid environment configuration: ');
  const zodError = error as ZodError;
  console.error(z.prettifyError(zodError));
  process.exit(1);
}

export default environment;
